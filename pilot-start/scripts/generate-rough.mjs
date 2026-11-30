#!/usr/bin/env node
/**
 * Pre-render Rough.js paths to inline SVG JSON for fixed seeds at build time.
 * Reads reference/board/rough.js when present; otherwise emits an empty catalog.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const roughJs = path.join(root, "reference/board/rough.js");
const outDir = path.join(root, "src/data");
const outFile = path.join(outDir, "rough-paths.json");

const catalog = { version: 1, items: [] };

if (fs.existsSync(roughJs)) {
  // When rough.js lands, map its export definitions here.
  console.log("generate-rough: rough.js found — extend generator to match its API");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(catalog, null, 2));
console.log(`generate-rough: wrote ${outFile}`);