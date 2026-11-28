import { defineConfig } from "astro/config";

const siteMode = process.env.SITE_MODE === "production" ? "production" : "staging";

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
