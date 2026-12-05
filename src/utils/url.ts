/**
 * Prefix a relative asset or route path with Astro's configured `BASE_URL`,
 * ensuring all links and `public/` assets resolve cleanly under a subpath
 * as well as at domain root (`/`).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
