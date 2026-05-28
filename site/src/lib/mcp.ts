import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './href';
import type { Artifact } from './artifacts';

export interface McpServer {
  /** slug do diretório, ex.: "notion" */
  slug: string;
  /** caminho do arquivo-fonte relativo ao repo, ex.: "mcp/notion/server.json" */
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
    .sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
}

export function getMcp(slug: string, servers: McpServer[]): McpServer | undefined {
  return servers.find((s) => s.slug === slug);
}

/** Reverse lookup: quem declara depender deste MCP. */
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
 * Valida as dependências MCP: todo slug referenciado por um artefato ou pacote
 * precisa existir no cadastro. Lança erro (derruba o build) se houver vínculo órfão.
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
        errors.push(`${a.type}/${a.slug} → mcp "${ref}" não existe em mcp/`);
      }
    }
  }
  for (const p of packages) {
    for (const ref of p.mcp) {
      if (!known.has(ref)) {
        errors.push(`package/${p.slug} → mcp "${ref}" não existe em mcp/`);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `Vínculos MCP inválidos (${errors.length}):\n  - ${errors.join('\n  - ')}\n` +
        `Cadastre o servidor em mcp/<slug>/server.json ou corrija a referência.`,
    );
  }
}
