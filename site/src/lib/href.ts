// Prefixes an internal path with the `base` configured in Astro (e.g. "/ai-platform").
// Needed because the site is served as a GitHub Pages project page, and raw links
// (outside Starlight's routing) don't get the base automatically.
const BASE = import.meta.env.BASE_URL; // "/" without base, "/ai-platform/" with base

export function withBase(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  return path.startsWith('/') ? `${base}${path}` : `${base}/${path}`;
}
