import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");

const OUT = "/opt/cursor/artifacts";
const BASE = process.env.PREVIEW_URL || "http://127.0.0.1:4321";
const PEOPLE = `${BASE}/work/workflow-backend-spring-boot`;

mkdirSync(OUT, { recursive: true });

function preview() {
  return new Promise((resolve) => {
    const child = spawn("npx", ["astro", "preview", "--host", "127.0.0.1", "--port", "4321"], {
      cwd: process.cwd(),
      stdio: "ignore",
      detached: true,
    });
    setTimeout(resolve, 2500);
    process.on("exit", () => child.kill());
  });
}

async function shot(page, path, name, opts = {}) {
  await page.setViewportSize(opts.viewport || { width: 1440, height: 900 });
  if (opts.goto !== false) await page.goto(path, { waitUntil: "networkidle" });
  if (opts.waitMs) await page.waitForTimeout(opts.waitMs);
  if (opts.scrollY != null) await page.evaluate((y) => window.scrollTo(0, y), opts.scrollY);
  if (opts.scrollWait) await page.waitForTimeout(opts.scrollWait);
  if (opts.click) {
    const el = page.locator(opts.click);
    await el.scrollIntoViewIfNeeded();
    await el.click();
    await page.waitForTimeout(300);
  }
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: opts.fullPage });
}

async function main() {
  await preview();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();

  await shot(page, `${BASE}/`, "marked-hero-before", {
    viewport: { width: 1440, height: 900 },
    waitMs: 400,
  });

  await shot(page, `${BASE}/`, "marked-hero-after", {
    viewport: { width: 1440, height: 900 },
    goto: false,
    waitMs: 2200,
  });

  await shot(page, `${BASE}/`, "marked-hero-after-1024", {
    viewport: { width: 1024, height: 900 },
    waitMs: 2200,
  });

  await shot(page, `${BASE}/`, "marked-hero-after-360", {
    viewport: { width: 360, height: 740 },
    waitMs: 2200,
  });

  await shot(page, `${BASE}/`, "marked-home-mobile", {
    viewport: { width: 390, height: 844 },
    waitMs: 500,
    fullPage: true,
  });

  await page.goto(PEOPLE, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const fig = page.locator(".migration-figure");
  await page.setViewportSize({ width: 1024, height: 900 });
  for (let i = 1; i <= 3; i++) {
    const frac = i === 1 ? 0 : i === 2 ? 0.45 : 0.85;
    await fig.scrollIntoViewIfNeeded();
    const box = await fig.boundingBox();
    if (box) {
      const y = Math.max(0, box.y + box.height * frac - 200);
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    }
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/marked-people-diagram-${i}.png` });
  }

  await page.goto(PEOPLE, { waitUntil: "networkidle" });
  const claim = page.locator("[data-claim]").first();
  await claim.scrollIntoViewIfNeeded();
  await claim.click();
  await page.waitForTimeout(400);
  await page.screenshot({
    path: `${OUT}/marked-margin-bracket.png`,
    fullPage: false,
  });

  await browser.close();
  console.log("screenshots written to", OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});