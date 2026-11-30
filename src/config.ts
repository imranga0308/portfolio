/** Change this one line when the domain is chosen. Canonical URLs and JSON-LD read it from here. */
export const DOMAIN = "DOMAIN";

export const SITE_MODE: "staging" | "preview" | "production" = __SITE_MODE__;

export const EMAIL = "rangaswamy1998@gmail.com";

export const origin = `https://${DOMAIN}`;

export function canonical(path: string) {
  if (path === "/") return `${origin}/`;
  return `${origin}${path}`;
}