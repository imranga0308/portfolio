import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");

const OUT = "/opt/cursor/artifacts";
const BASE = process.env.PREVIEW_URL || "http://127.0.0.1:4321";
const WIDTHS = [360, 768, 1024, 1440];
const WAIT_MS = 2800;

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

async function auditPen(page) {
  return page.evaluate(() => {
    const svg = document.getElementById("hero-pen-svg");
    const wrap = document.querySelector(".hero-pen-wrap");
    if (!svg || !wrap) return { ok: false, errors: ["missing hero pen svg"] };

    svg.querySelectorAll(".pen-stroke").forEach((p) => {
      p.style.strokeDasharray = "none";
      p.style.strokeDashoffset = "0";
    });

    const errors = [];
    const anchors = ["ul-analyse", "ul-build", "ul-live", "circle"];

    function rangeRects(el) {
      if (!el) return [];
      const range = document.createRange();
      range.selectNodeContents(el);
      return [...range.getClientRects()].filter((r) => r.width > 4 && r.height > 4);
    }

    function overlap(a, b) {
      return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    }

    function ownerRects() {
      const map = [];
      for (const id of anchors) {
        const el = wrap.querySelector(`[data-pen="${id}"]`);
        for (const r of rangeRects(el)) map.push({ owner: id, rect: r });
      }
      const kw = wrap.querySelector(".keyword");
      for (const r of rangeRects(kw)) map.push({ owner: "keyword", rect: r });
      wrap.querySelectorAll(".door-kicker, .door-title").forEach((el) => {
        for (const r of rangeRects(el)) map.push({ owner: "door-label", rect: r });
      });
      return map;
    }

    const glyphs = ownerRects();

    for (const path of svg.querySelectorAll("path[data-pen-role]")) {
      const pb = path.getBoundingClientRect();
      if (pb.width < 1 && pb.height < 1) continue;

      const role = path.dataset.penRole;
      const anchor = path.dataset.penAnchor;
      const py = pb.top;
      const midY = (pb.top + pb.bottom) / 2;

      if (role === "underline" && anchor) {
        const el = wrap.querySelector(`[data-pen="${anchor}"]`);
        const fs = el ? parseFloat(getComputedStyle(el).fontSize) : 16;
        const tol = fs * 0.3;
        let yOk = false;
        for (const r of rangeRects(el)) {
          if (py >= r.top - 1 && py <= r.bottom + tol) yOk = true;
        }
        if (!yOk) errors.push(`underline ${anchor}: y outside line box`);
      }

      if (role === "door-tick") {
        const doors = [...wrap.querySelectorAll(".hero-doors .door")];
        const i = [...svg.querySelectorAll('path[data-pen-role="door-tick"]')].indexOf(path);
        const dr = doors[i]?.getBoundingClientRect();
        if (dr && pb.bottom > dr.top) errors.push("door-tick crosses card top");
        continue;
      }

      for (const { owner, rect } of glyphs) {
        if (!overlap(pb, rect)) continue;
        if (role === "circle" && owner === "circle") continue;
        if (role === "underline" && owner === anchor) continue;
        if (midY > rect.top + 2 && midY < rect.bottom - 2) {
          errors.push(`${role}/${anchor} strikethrough ${owner}`);
        }
      }
    }

    if (document.documentElement.scrollWidth > window.innerWidth + 1) {
      errors.push("horizontal overflow");
    }

    return { ok: errors.length === 0, errors: [...new Set(errors)] };
  });
}

async function main() {
  await preview();
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ reducedMotion: "no-preference" });

  for (const width of WIDTHS) {
    const page = await context.newPage();
    await page.setViewportSize({ width, height: Math.max(740, 900) });
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(WAIT_MS);
    const audit = await auditPen(page);
    console.log(`audit ${width}:`, audit.ok ? "ok" : audit.errors.join("; "));
    if (!audit.ok) {
      await browser.close();
      process.exit(1);
    }
    if (width === 360) {
      await page.screenshot({ path: `${OUT}/marked-hero-after-360.png` });
    }
    if (width === 1440) {
      await page.screenshot({ path: `${OUT}/marked-hero-after.png` });
    }
    await page.close();
  }

  await browser.close();
  console.log("pen checks passed; screenshots at 360 and 1440 in", OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});