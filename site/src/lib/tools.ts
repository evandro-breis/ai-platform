import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

export interface Tool {
  slug: string;
  label: string;
  color: string;
  icon: string;
  description?: string;
}

// taxonomy.yaml lives at the ROOT of the repository (../../../ from site/src/lib/).
const taxonomyPath = fileURLToPath(new URL('../../../taxonomy.yaml', import.meta.url));
const raw = parse(readFileSync(taxonomyPath, 'utf-8')) as { tools?: Tool[] };

export const tools: Tool[] = raw.tools ?? [];
export const toolMap = new Map(tools.map((t) => [t.slug, t]));

export function getTool(slug: string): Tool {
  return toolMap.get(slug) ?? { slug, label: slug, color: '#9aa0a6', icon: 'tag' };
}
