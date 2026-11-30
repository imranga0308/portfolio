// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  base: "/ranga",
  output: "static",
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});