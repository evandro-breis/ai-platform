import { categoryMap } from './categories';
import { toolMap } from './tools';
import type { Artifact } from './artifacts';
import type { McpServer } from './mcp';

interface PackageRef {
  slug: string;
  categories: string[];
  tools: string[];
}

/**
 * Garante que todo slug em `categories`/`tools` (artefatos, MCPs e pacotes) exista
 * em taxonomy.yaml. Derruba o build se houver slug inválido.
 */
export function validateTaxonomyReferences(
  artifacts: Artifact[],
  mcpServers: McpServer[],
  packages: PackageRef[],
): void {
  const errors: string[] = [];

  function checkSlugs(
    label: string,
    cats: string[],
    tls: string[],
  ): void {
    for (const c of cats) {
      if (!categoryMap.has(c)) errors.push(`${label} → categoria "${c}" não existe em taxonomy.yaml`);
    }
    for (const t of tls) {
      if (!toolMap.has(t)) errors.push(`${label} → tool "${t}" não existe em taxonomy.yaml`);
    }
  }

  for (const a of artifacts) checkSlugs(`${a.type}/${a.slug}`, a.categories, a.tools);
  for (const s of mcpServers) checkSlugs(`mcp/${s.slug}`, s.categories, []);
  for (const p of packages) checkSlugs(`package/${p.slug}`, p.categories, p.tools);

  if (errors.length > 0) {
    throw new Error(
      `Slugs de taxonomia inválidos (${errors.length}):\n  - ${errors.join('\n  - ')}\n` +
        `Cadastre o slug em taxonomy.yaml ou corrija a referência no frontmatter.`,
    );
  }
}
