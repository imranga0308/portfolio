import type { APIRoute } from "astro";
import { canonical } from "../config";

const paths = [
  "/",
  "/work",
  "/work/workflow-backend-spring-boot",
  "/work/spring-boot-3-upgrade-case-study",
  "/work/temenos-t24-data-discovery",
  "/work/spring-boot-sql-performance-tuning",
  "/about",
  "/beyond",
  "/beyond/reva-packaging-website",
  "/beyond/java-talent-network-website",
  "/beyond/java-talent-network-community",
  "/services",
  "/services/spring-boot-3-upgrade",
  "/services/sql-performance-tuning",
  "/services/website-development-bangalore",
  "/services/website-care-and-seo",
  "/contact",
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const body = paths
    .map((path) => `  <url><loc>${canonical(path)}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
