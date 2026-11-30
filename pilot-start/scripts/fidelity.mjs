#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const artDir = path.join("/opt/cursor/artifacts");
const refDir = path.join(root, "reference/board/png/ships");
const builtDir = path.join(artDir, "pilot-fidelity");

const widths = [
  { name: "1440", w: 1440, h: 900 },
  { name: "390", w: 390, h: 844 },
];

const preview = process.env.PILOT_PREVIEW_URL || "http://127.0.0.1:4321/ranga/";

fs.mkdirSync(builtDir, { recursive: true });
fs.mkdirSync(artDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
const summaries = [];

for (const { name, w, h } of widths) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(preview, { waitUntil: "networkidle" });
  await page.waitForFunction(
    () => document.documentElement.dataset.ready === "1",
    null,
    { timeout: 30000 },
  );
  await page.waitForTimeout(300);
  const shot = path.join(artDir, `pilot-start-${name}.png`);
  await page.screenshot({ path: shot, fullPage: true });

  const ref = path.join(refDir, `start-${name === "1440" ? "desktop" : "mobile"}.png`);
  if (!fs.existsSync(ref)) {
    console.warn(`fidelity: missing reference ${ref}`);
    summaries.push({ viewport: name, error: "missing reference" });
    continue;
  }

  const imgA = PNG.sync.read(fs.readFileSync(ref));
  const imgB = PNG.sync.read(fs.readFileSync(shot));
  const width = Math.min(imgA.width, imgB.width);
  const height = Math.min(imgA.height, imgB.height);
  const a = new PNG({ width, height });
  const b = new PNG({ width, height });
  const diff = new PNG({ width, height });

  PNG.bitblt(imgA, a, 0, 0, width, height, 0, 0);
  PNG.bitblt(imgB, b, 0, 0, width, height, 0, 0);

  const mismatched = pixelmatch(a.data, b.data, diff.data, width, height, {
    threshold: 0.1,
    includeAA: true,
  });
  const pct = ((mismatched / (width * height)) * 100).toFixed(2);
  const diffPath = path.join(builtDir, `diff-${name}.png`);
  fs.writeFileSync(diffPath, PNG.sync.write(diff));

  const side = new PNG({ width: width * 2, height });
  PNG.bitblt(a, side, 0, 0, width, height, 0, 0);
  PNG.bitblt(b, side, 0, 0, width, height, width, 0);
  const sidePath = path.join(builtDir, `side-by-side-${name}.png`);
  fs.writeFileSync(sidePath, PNG.sync.write(side));

  summaries.push({
    viewport: name,
    width,
    height,
    mismatched,
    pct: Number(pct),
    diffPath,
    sidePath,
    reference: ref,
    build: shot,
  });
  console.log(`fidelity ${name}: ${pct}% pixels differ → ${diffPath}`);
}

fs.writeFileSync(path.join(builtDir, "fidelity-summary.json"), JSON.stringify(summaries, null, 2));
await browser.close();