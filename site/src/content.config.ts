import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { glob } from 'astro/loaders';

/** Servidor MCP: cadastro em JSON com a config de conexão + metadados de catálogo. */
const mcpSchema = z.object({
  title: z.string().optional(),
  description: z.string(),
  categories: z.array(z.string()).default([]),
  transport: z.enum(['stdio', 'http', 'sse']).default('stdio'),
  // stdio
  command: z.string().optional(),
  args: z.array(z.string()).default([]),
  env: z.record(z.string()).default({}),
  // http / sse
  url: z.string().optional(),
  headers: z.record(z.string()).optional(),
  homepage: z.string().optional(),
  owner: z.string().optional(),
  status: z.enum(['active', 'draft', 'deprecated']).default('active'),
  tags: z.array(z.string()).default([]),
});

/**
 * Schema dos artefatos (agents / skills / rules). Tolerante ao formato atual:
 * `title` e `name` são opcionais (o catálogo faz fallback), apenas `description` é obrigatório.
 * O `type` é inferido pela pasta (coleção), por isso não é exigido aqui.
 */
const artifactSchema = z.object({
  title: z.string().optional(),
  name: z.string().optional(),
  description: z.string(),
  type: z.enum(['agent', 'skill', 'rule']).optional(),
  categories: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  mcp: z.array(z.string()).default([]),
  package: z.string().optional(),
  owner: z.string().optional(),
  status: z.enum(['active', 'draft', 'deprecated']).default('active'),
  tags: z.array(z.string()).default([]),
});

/** Manifesto de pacote: declara artefatos (skills + agents), categorização e ferramentas-alvo do bundle. */
const packageSchema = z.object({
  type: z.literal('package').optional(),
  title: z.string(),
  description: z.string(),
  categories: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  mcp: z.array(z.string()).default([]),
  owner: z.string().optional(),
  status: z.enum(['active', 'draft', 'deprecated']).default('active'),
  version: z.string().optional(),
  members: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
});

export const collections = {
  // Páginas narrativas do site (guias). Coleção padrão do Starlight.
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),

  // Registro de artefatos lido das pastas tipadas na RAIZ do repositório.
  agents: defineCollection({
    loader: glob({ pattern: '**/*.md', base: '../agents' }),
    schema: artifactSchema,
  }),
  skills: defineCollection({
    loader: glob({ pattern: '**/*.md', base: '../skills' }),
    schema: artifactSchema,
  }),
  rules: defineCollection({
    loader: glob({ pattern: '**/*.md', base: '../rules' }),
    schema: artifactSchema,
  }),
  packages: defineCollection({
    loader: glob({ pattern: '**/*.md', base: '../packages' }),
    schema: packageSchema,
  }),
  // Cadastro de servidores MCP, lido dos JSON em mcp/<slug>/server.json na RAIZ.
  mcp: defineCollection({
    loader: glob({ pattern: '**/*.json', base: '../mcp' }),
    schema: mcpSchema,
  }),
};
