// Prefixa um caminho interno com o `base` configurado no Astro (ex.: "/ai-platform").
// Necessário porque o site é servido como project page do GitHub Pages, e links
// crus (fora do roteamento do Starlight) não recebem o base automaticamente.
const BASE = import.meta.env.BASE_URL; // "/" sem base, "/ai-platform/" com base

export function withBase(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  return path.startsWith('/') ? `${base}${path}` : `${base}/${path}`;
}
