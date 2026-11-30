import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const arg = process.argv[2];
const mode =
  arg === "production" ? "production" : arg === "preview" ? "preview" : "staging";
const dist = new URL("../dist/", import.meta.url).pathname;
const failures = [];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const html = htmlFiles
  .map((file) => readFileSync(file, "utf8"))
  .join("\n")
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&amp;/g, "&");

const expected = [
  "index.html",
  "work.html",
  "work/workflow-backend-spring-boot.html",
  "work/spring-boot-3-upgrade-case-study.html",
  "work/temenos-t24-data-discovery.html",
  "work/spring-boot-sql-performance-tuning.html",
  "about.html",
  "beyond.html",
  "beyond/reva-packaging-website.html",
  "beyond/java-talent-network-website.html",
  "beyond/java-talent-network-community.html",
  "services.html",
  "services/spring-boot-3-upgrade.html",
  "services/sql-performance-tuning.html",
  "services/java-ai-agents.html",
  "services/website-development-bangalore.html",
  "services/website-care-and-seo.html",
  "contact.html",
  "404.html",
  "sitemap.xml",
  "site.webmanifest",
];

for (const relative of expected) {
  if (!files.some((file) => file.endsWith(relative))) failures.push(`missing ${relative}`);
}

if (html.includes("Dev note:")) failures.push("Dev note shipped");
if (/linear-gradient|radial-gradient|conic-gradient/.test(html)) failures.push("gradient in HTML");

const css = files.filter((file) => file.endsWith(".css")).map((file) => readFileSync(file, "utf8")).join("\n");
if (/linear-gradient|radial-gradient|conic-gradient/.test(css)) failures.push("gradient in CSS");
if (/#[0-9a-f]*[89a-f][0-9a-f]*\b/i.test(css) && /purple|violet|#7c3aed|#6d28d9|#8b5cf6/i.test(css)) {
  failures.push("purple in CSS");
}

const hero = "Hand me the whole problem. I analyse it, build it, and take it live.";
const home = readFileSync(join(dist, "index.html"), "utf8");
if (!home.includes(hero)) failures.push("hero line missing");
if ((home.match(/<h1[\s>]/g) || []).length !== 1) failures.push("home h1 count");
if (!home.includes("Hiring a Java backend engineer?")) failures.push("home hero door missing");
if (home.includes("What I bring")) failures.push("What I bring still on home");
if (home.includes("the best way to deliver")) failures.push('home still says "best way"');

for (const phrase of ["single-handedly", "on my own", "only developer", "five years of Java"]) {
  if (html.toLowerCase().includes(phrase)) failures.push(`banned phrase: ${phrase}`);
}
if (/\bsolo\b/i.test(html)) failures.push("banned phrase: solo");

const quotes = [
  "He doesn't just build software; he analyses, questions, and refines every component.",
  "His ability to articulate complex concepts clearly, help developers gain confidence, and build strong technical foundations.",
  "It's rare to find someone who is both technically strong and such a genuinely good human being.",
  "Always willing to dive deep into complex technical issues until he finds the right solution.",
  "His ability to stay calm under pressure and deliver high-quality work consistently.",
  "His analytical approach was invaluable in translating product needs into high-quality technical implementations.",
  "super reliable, sharp at what he does, and always willing to lend a hand.",
];
for (const quote of quotes) {
  const count = html.split(quote).length - 1;
  if (count !== 1) failures.push(`quote count ${count}: ${quote.slice(0, 32)}`);
}

const confirmCount = html.split("[CONFIRM").length - 1;
const needCount = html.split("[NEED").length - 1;
if (mode === "production") {
  if (confirmCount || needCount) failures.push(`markers remain: ${confirmCount} CONFIRM, ${needCount} NEED`);
  if (html.includes("noindex")) failures.push("production pages are noindex");
} else if (mode === "preview") {
  if (confirmCount || needCount) failures.push(`preview build still has markers: ${confirmCount} CONFIRM, ${needCount} NEED`);
  if (html.includes('class="marker"')) failures.push("preview build shipped marker boxes");
  if (home.includes("Hiring for a role?")) failures.push("preview contact still shows role block");
} else {
  if (confirmCount < 1 || needCount < 1) failures.push("staging build is missing markers");
  if (!home.includes('name="robots" content="noindex, nofollow"')) failures.push("staging home is missing noindex");
}

const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
if (sitemap.includes("java-ai-agents")) failures.push("Java AI agent page is in the sitemap");
if (sitemap.includes("spring-boot-sql-performance-tuning")) failures.push("Faster Backends is in the sitemap");
if (!sitemap.includes("https://DOMAIN/")) failures.push("sitemap is missing DOMAIN");
if (!sitemap.includes("spring-boot-3-upgrade")) failures.push("sitemap is missing a service URL");
if (/<lastmod>/.test(sitemap)) failures.push("sitemap still has lastmod");

const vercel = readFileSync(join(dist, "..", "vercel.json"), "utf8");
if (mode !== "staging" && !vercel.includes("Content-Security-Policy")) failures.push("production vercel.json missing CSP");

const fontDir = new URL("../public/fonts/", import.meta.url).pathname;
const fontBytes = ["newsreader.woff2", "familjen-grotesk.woff2"].reduce(
  (sum, name) => sum + statSync(join(fontDir, name)).size,
  0,
);
if (fontBytes > 110 * 1024) failures.push(`fonts are ${fontBytes} bytes`);
if (!statSync(join(fontDir, "newsreader-italic.woff2")).size) failures.push("newsreader italic missing");
if (!files.some((file) => file.endsWith("fonts/newsreader-italic.woff2"))) failures.push("dist missing newsreader italic");

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(
  `check-build ${mode} ok. markers CONFIRM ${confirmCount}, NEED ${needCount}. fonts ${fontBytes} bytes.`,
);