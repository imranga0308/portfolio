import { mkdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";

const cards = [
  ["home", "Hand me the whole problem. I analyse it, build it, and take it live.", ""],
  ["work", "Work", ""],
  ["workflow-backend-spring-boot", "People 2.0", ""],
  ["spring-boot-3-upgrade-case-study", "Spring Boot upgrade, as a proof of concept", ""],
  ["temenos-t24-data-discovery", "Data discovery for Temenos T24", ""],
  ["spring-boot-sql-performance-tuning", "Faster Backends", ""],
  ["about", "I taught myself Java. These are the release notes.", ""],
  ["beyond", "Beyond the day job", ""],
  ["reva-packaging-website", "Reva Packaging website", ""],
  ["java-talent-network-website", "Java Talent Network website", ""],
  ["java-talent-network-community", "Java Talent Network", ""],
  ["services", "Freelance Java and website services", ""],
  ["spring-boot-3-upgrade", "Spring Boot 2 to 3 upgrade audit", "From $500"],
  ["sql-performance-tuning", "Spring Boot SQL performance tuning", "From $450"],
  ["java-ai-agents", "Java AI agent prototype", "From $700"],
  ["website-development-bangalore", "Website developer in Bengaluru (Bangalore) for small businesses", "From INR 40,000"],
  ["website-care-and-seo", "Monthly website care and SEO", "From INR 5,000 a month"],
  ["contact", "Tell me what you're building", ""],
  ["404", "That page isn't here.", ""],
];

const outDir = fileURLToPath(new URL("../public/og/", import.meta.url));
mkdirSync(outDir, { recursive: true });
const fontPath = fileURLToPath(new URL("./fonts/newsreader.ttf", import.meta.url));

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function wrap(text, limit) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > limit && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

for (const [file, heading, price] of cards) {
  const size = heading.length > 70 ? 56 : heading.length > 42 ? 64 : 76;
  const limit = size === 76 ? 22 : size === 64 ? 26 : 30;
  const lines = wrap(heading, limit);
  const start = 250 - ((lines.length - 1) * (size + 8)) / 2;
  const text = lines
    .map((line, index) => `<text x="72" y="${start + index * (size + 8)}" font-size="${size}">${escapeXml(line)}</text>`)
    .join("");
  const priceText = price
    ? `<text x="72" y="${start + lines.length * (size + 8) + 24}" font-size="40">${escapeXml(price)}</text>`
    : "";
  const titleSize = 96;
  const titleLines = wrap(heading, 18);
  const title = titleLines
    .map((line, index) => `<text x="72" y="${210 + index * 104}" font-size="${titleSize}">${escapeXml(line)}</text>`)
    .join("");
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F2EA"/>
  <path d="M28 40 H48 M38 30 V50 M1152 40 H1172 M1162 30 V50 M28 578 H48 M38 568 V588 M1152 578 H1172 M1162 568 V588" fill="none" stroke="#C8C3B6" stroke-width="1"/>
  <text x="72" y="120" font-size="24" font-family="Newsreader" letter-spacing="2" fill="#5C5A52">RANGASWAMY H · JAVA BACKEND · BENGALURU</text>
  <g font-family="Newsreader" font-weight="500" fill="#1A1A17">${title}</g>
  <rect x="0" y="626" width="1200" height="4" fill="#1A1A17"/>
</svg>`;
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
    font: {
      fontFiles: [fontPath],
      loadSystemFonts: false,
      defaultFontFamily: "Newsreader",
    },
  });
  const png = resvg.render().asPng();
  const dest = `${outDir}/${file}.jpg`;
  await sharp(png).jpeg({ quality: 72, mozjpeg: true }).toFile(dest);
  const sizeBytes = statSync(dest).size;
  if (sizeBytes > 100 * 1024) {
    throw new Error(`${file}.jpg is ${sizeBytes} bytes`);
  }
  console.log(`${file}.jpg ${sizeBytes}`);
}

readFileSync(fontPath);
