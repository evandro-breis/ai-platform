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
 * Ensures every slug in `categories`/`tools` (artifacts, MCPs and packages) exists
 * in taxonomy.yaml. Fails the build if there is an invalid slug.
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
      if (!categoryMap.has(c)) errors.push(`${label} → category "${c}" does not exist in taxonomy.yaml`);
    }
    for (const t of tls) {
      if (!toolMap.has(t)) errors.push(`${label} → tool "${t}" does not exist in taxonomy.yaml`);
    }
  }

  for (const a of artifacts) checkSlugs(`${a.type}/${a.slug}`, a.categories, a.tools);
  for (const s of mcpServers) checkSlugs(`mcp/${s.slug}`, s.categories, []);
  for (const p of packages) checkSlugs(`package/${p.slug}`, p.categories, p.tools);

  if (errors.length > 0) {
    throw new Error(
      `Invalid taxonomy slugs (${errors.length}):\n  - ${errors.join('\n  - ')}\n` +
        `Register the slug in taxonomy.yaml or fix the reference in the frontmatter.`,
    );
  }
}
