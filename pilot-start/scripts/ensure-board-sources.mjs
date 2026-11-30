#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const start =
  [path.join(root, "reference/board/start.html"), path.join(root, "reference/board/pages-ships/start.html")].find(
    (p) => fs.existsSync(p),
  ) ?? path.join(root, "reference/board/start.html");
const allowStub = process.env.PILOT_BOARD_STUB === "1";

if (fs.existsSync(start)) {
  console.log("ensure-board: start.html present");
  process.exit(0);
}

if (allowStub) {
  console.warn("ensure-board: PILOT_BOARD_STUB=1 — building without locked start.html");
  process.exit(0);
}

console.error(
  "ensure-board: missing reference/board/start.html\n" +
    "Run: npm run sync-board  (or copy uploads/ into reference/board/)\n" +
    "For scaffold-only build: PILOT_BOARD_STUB=1 npm run build",
);
process.exit(1);