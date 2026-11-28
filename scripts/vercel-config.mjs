import { writeFileSync } from "node:fs";

const mode = process.argv[2] === "production" ? "production" : "staging";

const config = {
  cleanUrls: true,
  trailingSlash: false,
};

if (mode === "staging") {
  config.headers = [
    {
      source: "/(.*)",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ];
}

writeFileSync(new URL("../vercel.json", import.meta.url), `${JSON.stringify(config, null, 2)}\n`);
console.log(`vercel.json written for ${mode}`);
