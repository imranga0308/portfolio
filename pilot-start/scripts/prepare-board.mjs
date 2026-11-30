#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ref = path.join(root, "reference/board");
const pubAssets = path.join(root, "public/assets");
const pubFonts = path.join(pubAssets, "fonts");

const startSrc =
  [
    path.join(ref, "pages-ships/start.html"),
    path.join(ref, "start.html"),
  ].find((p) => fs.existsSync(p)) ?? null;

if (!startSrc) {
  console.warn("prepare-board: no start.html — skip");
  process.exit(0);
}

fs.mkdirSync(path.join(ref, "pages-ships"), { recursive: true });
if (startSrc !== path.join(ref, "start.html")) {
  fs.copyFileSync(startSrc, path.join(ref, "start.html"));
}

const assetDir = fs.existsSync(path.join(ref, "assets"))
  ? path.join(ref, "assets")
  : ref;

for (const name of ["board.css", "board.js", "rough.js"]) {
  const from = path.join(assetDir, name);
  if (!fs.existsSync(from)) continue;
  fs.mkdirSync(pubAssets, { recursive: true });
  fs.copyFileSync(from, path.join(pubAssets, name));
}

const fontSrc = path.join(assetDir, "fonts");
fs.mkdirSync(pubFonts, { recursive: true });

const fontMap = [
  ["Kalam-Regular.ttf", "Kalam-Regular.woff2"],
  ["Kalam-Bold.ttf", "Kalam-Bold.woff2"],
  ["FamiljenGrotesk.ttf", "FamiljenGrotesk.woff2"],
];

for (const [ttf, woff2] of fontMap) {
  const ttfPath = path.join(fontSrc, ttf);
  const out = path.join(pubFonts, woff2);
  if (!fs.existsSync(ttfPath)) continue;
  if (!fs.existsSync(out)) {
    execSync(`woff2_compress "${ttfPath}"`, { cwd: pubFonts, stdio: "inherit" });
    const produced = path.join(fontSrc, woff2);
    if (fs.existsSync(produced)) fs.renameSync(produced, out);
    else if (fs.existsSync(path.join(pubFonts, ttf.replace(".ttf", ".woff2")))) {
      fs.renameSync(path.join(pubFonts, ttf.replace(".ttf", ".woff2")), out);
    }
  }
}

const cssPath = path.join(pubAssets, "board.css");
if (fs.existsSync(cssPath)) {
  let css = fs.readFileSync(cssPath, "utf8");
  css = css
    .replace(/url\(fonts\/Kalam-Bold\.ttf\)/g, 'url(fonts/Kalam-Bold.woff2) format("woff2")')
    .replace(/url\(fonts\/Kalam-Regular\.ttf\)/g, 'url(fonts/Kalam-Regular.woff2) format("woff2")')
    .replace(/url\(fonts\/FamiljenGrotesk\.ttf\)/g, 'url(fonts/FamiljenGrotesk.woff2) format("woff2")')
    .replace(/font-display:block/g, "font-display:swap");
  fs.writeFileSync(cssPath, css);
}

console.log("prepare-board: assets staged under public/assets/");