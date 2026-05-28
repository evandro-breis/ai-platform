import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

export interface Category {
  slug: string;
  label: string;
  color: string;
  icon: string;
  description?: string;
}

// taxonomy.yaml lives at the ROOT of the repository (../../../ from site/src/lib/).
const taxonomyPath = fileURLToPath(new URL('../../../taxonomy.yaml', import.meta.url));
const raw = parse(readFileSync(taxonomyPath, 'utf-8')) as { categories?: Category[] };

export const categories: Category[] = raw.categories ?? [];
export const categoryMap = new Map(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category {
  return (
    categoryMap.get(slug) ?? { slug, label: slug, color: '#9aa0a6', icon: 'tag' }
  );
}
