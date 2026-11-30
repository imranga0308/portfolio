import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");

const widths = [360, 768, 1024, 1440];
const BASE = "http://127.0.0.1:4321/";

async function main() {
  const browser = await chromium.launch();
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(BASE, { waitUntil: "networkidle" });
    await page.waitForTimeout(2800);
    const ok = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    const paths = await page.locator("#hero-pen-svg path").count();
    console.log(width, "overflow", ok ? "ok" : "FAIL", "paths", paths);
    if (width === 360 || width === 1440) {
      await page.screenshot({
        path: `/opt/cursor/artifacts/marked-hero-after${width === 360 ? "-360" : ""}.png`,
      });
    }
    await page.close();
  }
  await browser.close();
}

main();