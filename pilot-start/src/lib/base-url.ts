export function joinBase(rel: string): string {
  const base = import.meta.env.BASE_URL || "/ranga/";
  const root = base.endsWith("/") ? base : `${base}/`;
  const clean = rel.replace(/^\//, "");
  return `${root}${clean}`;
}