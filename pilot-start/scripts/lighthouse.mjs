#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const url = process.env.PILOT_PREVIEW_URL || "http://127.0.0.1:4321/ranga/";
const outMobile = "/opt/cursor/artifacts/pilot-lighthouse.json";
const outDesktop = "/opt/cursor/artifacts/pilot-lighthouse-desktop.json";

const run = (form, dest) => {
  const args = [
    "lighthouse",
    url,
    "--output=json",
    `--output-path=${dest}`,
    "--quiet",
    "--chrome-flags=--headless --no-sandbox",
    "--only-categories=performance,accessibility,best-practices,seo",
    ...(form === "mobile" ? ["--form-factor=mobile", "--screenEmulation.mobile"] : ["--preset=desktop"]),
  ];
  const r = spawnSync("npx", args, { encoding: "utf8", stdio: "pipe" });
  if (r.status !== 0) {
    console.error(r.stderr || r.stdout);
    return null;
  }
  return JSON.parse(fs.readFileSync(dest, "utf8"));
};

const mobile = run("mobile", outMobile);
if (mobile?.categories) {
  console.log(
    "lighthouse mobile:",
    Object.entries(mobile.categories)
      .map(([k, v]) => `${k}=${Math.round(v.score * 100)}`)
      .join(" "),
  );
}

const desktop = run("desktop", outDesktop);
if (desktop?.categories) {
  console.log(
    "lighthouse desktop:",
    Object.entries(desktop.categories)
      .map(([k, v]) => `${k}=${Math.round(v.score * 100)}`)
      .join(" "),
  );
}