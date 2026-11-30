import fs from "node:fs";
import path from "node:path";

const BOARD_DIR = path.join(process.cwd(), "reference/board");

export function hasStartHtml(): boolean {
  return fs.existsSync(path.join(BOARD_DIR, "start.html"));
}

export function readStartBodyHtml(): string | null {
  const file = path.join(BOARD_DIR, "start.html");
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const match = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return match ? match[1].trim() : raw.trim();
}

export function readBoardCssExtra(): string | null {
  const file = path.join(BOARD_DIR, "board.css");
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8");
}