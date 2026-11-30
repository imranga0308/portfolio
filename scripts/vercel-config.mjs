import { writeFileSync } from "node:fs";

const raw = process.argv[2];
const mode = raw === "production" || raw === "preview" ? raw : "staging";

const config = {
  cleanUrls: true,
  trailingSlash: false,
};

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'",
  },
];

if (mode === "staging") {
  config.headers = [
    {
      source: "/(.*)",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, ...securityHeaders],
    },
  ];
} else {
  config.headers = [
    {
      source: "/(.*)",
      headers: securityHeaders,
    },
  ];
}

writeFileSync(new URL("../vercel.json", import.meta.url), `${JSON.stringify(config, null, 2)}\n`);
console.log(`vercel.json written for ${mode}`);