import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(pathToFileURL(process.cwd() + "/package.json"));
const { chromium } = require("playwright-core");
const axeSource = require("axe-core").source;
const base = process.env.A11Y_BASE || "http://127.0.0.1:4321";
const paths = ["/", "/about", "/work/workflow-backend-spring-boot", "/services", "/contact"];

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const failures = [];

for (const path of paths) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.addScriptTag({ content: axeSource });
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run(document, { resultTypes: ["violations"] });
    return result.violations.map((item) => `${item.id} (${item.nodes.length})`);
  });
  if (violations.length) failures.push(`${path}: ${violations.join(", ")}`);
  else console.log(`axe ${path} clean`);
}

await browser.close();
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
