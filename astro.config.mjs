import { defineConfig } from "astro/config";

const raw = process.env.SITE_MODE;
const siteMode =
  raw === "production" ? "production" : raw === "preview" ? "preview" : "staging";

export default defineConfig({
  site: "https://DOMAIN",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  vite: {
    define: {
      __SITE_MODE__: JSON.stringify(siteMode),
    },
  },
});