#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const url = process.env.PILOT_PREVIEW_URL || "http://127.0.0.1:4321/ranga/";
const out = path.join("/opt/cursor/artifacts", "pilot-axe.json");

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
const results = await new AxeBuilder({ page }).analyze();
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(results, null, 2));
await browser.close();

const violations = results.violations?.length ?? 0;
console.log(`axe: ${violations} violation(s) → ${out}`);
process.exit(violations > 0 ? 1 : 0);