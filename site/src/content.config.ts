import { defineCollection, z } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { glob } from 'astro/loaders';

/** MCP server: JSON registration with the connection config + catalog metadata. */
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
 * Artifact schema (agents / skills / rules). Tolerant of the current format:
 * `title` and `name` are optional (the catalog falls back), only `description` is required.
 * `type` is inferred from the folder (collection), so it is not required here.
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

/** Package manifest: declares artifacts (skills + agents), categorization and the bundle's target tools. */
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

// Each artifact lives in <collection>/<slug>/<file>. The collection id is the slug
// (parent directory name), regardless of the file name. This keeps the URL
// stable (`/catalog/skill/<slug>`) and avoids redundant ids like `slug/slug`.
const slugFromParentDir = ({ entry }: { entry: string }) =>
  entry.split(/[\\/]/)[0];

export const collections = {
  // Narrative site pages (guides). Starlight's default collection.
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),

  // Artifact registry read from the typed folders at the repository ROOT.
  agents: defineCollection({
    loader: glob({ pattern: '*/*.md', base: '../agents', generateId: slugFromParentDir }),
    schema: artifactSchema,
  }),
  skills: defineCollection({
    loader: glob({ pattern: '*/*.md', base: '../skills', generateId: slugFromParentDir }),
    schema: artifactSchema,
  }),
  rules: defineCollection({
    loader: glob({ pattern: '*/*.md', base: '../rules', generateId: slugFromParentDir }),
    schema: artifactSchema,
  }),
  packages: defineCollection({
    loader: glob({ pattern: '*/*.md', base: '../packages', generateId: slugFromParentDir }),
    schema: packageSchema,
  }),
  // MCP server registry, read from the JSON files in mcp/<slug>/server.json at the ROOT.
  mcp: defineCollection({
    loader: glob({ pattern: '*/*.json', base: '../mcp', generateId: slugFromParentDir }),
    schema: mcpSchema,
  }),
};
