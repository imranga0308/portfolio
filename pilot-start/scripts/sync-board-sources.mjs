#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dest = path.join(root, "reference/board");

const candidates = [
  process.env.BOARD_SOURCES_DIR,
  path.join(root, "uploads"),
  path.join(root, "..", "uploads"),
  path.join(root, "..", "pages-ships", ".."),
].filter(Boolean);

const names = [
  "pages-ships/start.html",
  "start.html",
  "assets/board.css",
  "board.css",
  "assets/board.js",
  "board.js",
  "assets/rough.js",
  "rough.js",
  "02-board-flow.md",
  "interaction-demo.html",
  "overview-board.png",
  "interaction-sheet.png",
  "png/ships/start-desktop.png",
  "png/ships/start-mobile.png",
];

let srcRoot = null;
for (const dir of candidates) {
  if (!dir || !fs.existsSync(dir)) continue;
  const hit = names.some((n) => fs.existsSync(path.join(dir, n)));
  if (hit) {
    srcRoot = dir;
    break;
  }
}

fs.mkdirSync(dest, { recursive: true });

if (!srcRoot) {
  console.warn("sync-board: no board sources directory found.");
  console.warn("Looked at:", candidates.join(", "));
  process.exit(0);
}

let copied = 0;
for (const name of names) {
  const from = path.join(srcRoot, name);
  if (!fs.existsSync(from)) continue;
  const to = path.join(dest, name);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  copied += 1;
}

console.log(`sync-board: copied ${copied} file(s) from ${srcRoot}`);