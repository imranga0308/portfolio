import { readFileSync, writeFileSync } from "node:fs";

const target = new URL("../src/data/previews.json", import.meta.url);
const current = JSON.parse(readFileSync(target, "utf8"));

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

async function readPage(url) {
  const response = await fetch(url, { headers: { "user-agent": "RangaswamyH-portfolio-build" } });
  if (!response.ok) throw new Error(`${url} ${response.status}`);
  const html = await response.text();
  const title = html.match(/<title[^>]*>(.*?)<\/title>/is);
  const description = html.match(/<meta[^>]+name=["']description["'][^>]*>/i);
  const content = description?.[0].match(/content=["'](.*?)["']/i);
  if (!title || !content) throw new Error(`Missing tags for ${url}`);
  return { title: decode(title[1]), description: decode(content[1]) };
}

try {
  const reva = await readPage("https://revapackaging.com/");
  const jtn = await readPage("https://javatalentnetwork.com/");
  const next = {
    fetchedAt: new Date().toISOString().slice(0, 10),
    reva: { address: "revapackaging.com", ...reva },
    jtn: { address: "javatalentnetwork.com", ...jtn },
  };
  writeFileSync(target, `${JSON.stringify(next, null, 2)}\n`);
  console.log("Google previews refreshed from live tags");
} catch (error) {
  console.warn(`Live preview fetch skipped: ${error.message}`);
  writeFileSync(target, `${JSON.stringify(current, null, 2)}\n`);
}
