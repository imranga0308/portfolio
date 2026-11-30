import fs from "node:fs";
import path from "node:path";
import { joinBase } from "./base-url";

const BOARD_DIR = path.join(process.cwd(), "reference/board");

function startPath(): string | null {
  const candidates = [
    path.join(BOARD_DIR, "start.html"),
    path.join(BOARD_DIR, "pages-ships/start.html"),
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? null;
}

export function hasStartHtml(): boolean {
  return startPath() !== null;
}

function rewriteAssetPaths(html: string): string {
  const asset = joinBase("assets/");
  return html
    .replace(/\.\.\/assets\//g, asset)
    .replace(/href="([^"]+\.html[^"]*)"/g, (_m, href) => `href="${joinBase(href)}"`);
}

export function readStartBodyHtml(): string | null {
  const file = startPath();
  if (!file) return null;
  const raw = fs.readFileSync(file, "utf8");
  const match = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!match) return null;
  let body = match[1].trim();
  body = body.replace(/<script[^>]*src="[^"]*board\.js"[^>]*><\/script>/gi, "");
  body = body.replace(/<script[^>]*src="[^"]*rough\.js"[^>]*><\/script>/gi, "");
  return rewriteAssetPaths(body);
}

export function readStartDocumentMeta(): {
  title: string;
  lang: string;
  dataMode: string;
  accent: string;
} | null {
  const file = startPath();
  if (!file) return null;
  const raw = fs.readFileSync(file, "utf8");
  const title = raw.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "Start";
  const lang = raw.match(/<html[^>]*\slang="([^"]+)"/i)?.[1] ?? "en-IN";
  const dataMode = raw.match(/<html[^>]*\sdata-mode="([^"]+)"/i)?.[1] ?? "ships";
  const accent =
    raw.match(/style="--accent:([^"]+)"/i)?.[1]?.trim() ?? "#1E1E1C";
  return { title, lang, dataMode, accent };
}

export function readBoardCssExtra(): string | null {
  return null;
}