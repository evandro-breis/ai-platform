import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './href';
import type { Artifact } from './artifacts';

export interface McpServer {
  /** the directory slug, e.g. "notion" */
  slug: string;
  /** path of the source file relative to the repo, e.g. "mcp/notion/server.json" */
  filePath: string;
  url: string;
  title: string;
  description: string;
  categories: string[];
  transport: 'stdio' | 'http' | 'sse';
  command?: string;
  args: string[];
  env: Record<string, string>;
  connectionUrl?: string;
  headers?: Record<string, string>;
  homepage?: string;
  owner?: string;
  status: string;
  tags: string[];
  entry: CollectionEntry<'mcp'>;
}

function normalize(entry: CollectionEntry<'mcp'>): McpServer {
  const slug = entry.id;
  const d = entry.data;
  return {
    slug,
    filePath: `mcp/${slug}/server.json`,
    url: withBase(`/catalog/mcp/${slug}`),
    title: d.title ?? slug,
    description: d.description,
    categories: d.categories ?? [],
    transport: d.transport,
    command: d.command,
    args: d.args ?? [],
    env: d.env ?? {},
    connectionUrl: d.url,
    headers: d.headers,
    homepage: d.homepage,
    owner: d.owner,
    status: d.status ?? 'active',
    tags: d.tags ?? [],
    entry,
  };
}

export async function getAllMcpServers(): Promise<McpServer[]> {
  const entries = await getCollection('mcp');
  return entries
    .map(normalize)
    .sort((a, b) => a.title.localeCompare(b.title, 'en'));
}

export function getMcp(slug: string, servers: McpServer[]): McpServer | undefined {
  return servers.find((s) => s.slug === slug);
}

/** Reverse lookup: who declares a dependency on this MCP. */
export function dependentsOf(
  slug: string,
  artifacts: Artifact[],
  packages: { slug: string; title: string; mcp: string[] }[],
): { artifacts: Artifact[]; packages: { slug: string; title: string }[] } {
  return {
    artifacts: artifacts.filter((a) => a.mcp.includes(slug)),
    packages: packages.filter((p) => p.mcp.includes(slug)),
  };
}

/**
 * Validates MCP dependencies: every slug referenced by an artifact or package
 * must exist in the registry. Throws an error (fails the build) if there is an orphan link.
 */
export function validateMcpReferences(
  artifacts: Artifact[],
  packages: { slug: string; mcp: string[] }[],
  servers: McpServer[],
): void {
  const known = new Set(servers.map((s) => s.slug));
  const errors: string[] = [];

  for (const a of artifacts) {
    for (const ref of a.mcp) {
      if (!known.has(ref)) {
        errors.push(`${a.type}/${a.slug} → mcp "${ref}" does not exist in mcp/`);
      }
    }
  }
  for (const p of packages) {
    for (const ref of p.mcp) {
      if (!known.has(ref)) {
        errors.push(`package/${p.slug} → mcp "${ref}" does not exist in mcp/`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `Invalid MCP links (${errors.length}):\n  - ${errors.join('\n  - ')}\n` +
        `Register the server in mcp/<slug>/server.json or fix the reference.`,
    );
  }
}
