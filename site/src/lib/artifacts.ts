import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './href';

export type ArtifactType = 'agent' | 'skill' | 'rule';
export type ArtifactCollection = 'agents' | 'skills' | 'rules';

export const TYPE_TO_COLLECTION: Record<ArtifactType, ArtifactCollection> = {
  agent: 'agents',
  skill: 'skills',
  rule: 'rules',
};

export const TYPE_LABEL: Record<ArtifactType, string> = {
  agent: 'Agent',
  skill: 'Skill',
  rule: 'Rule',
};

export interface Artifact {
  type: ArtifactType;
  collection: ArtifactCollection;
  /** slug do diretório do artefato, ex.: "check-ai-usage" */
  slug: string;
  /** id da entrada na coleção, ex.: "check-ai-usage/check-ai-usage" */
  id: string;
  /** rota da página de detalhe, ex.: "/catalog/skill/check-ai-usage" */
  url: string;
  title: string;
  description: string;
  categories: string[];
  tools: string[];
  mcp: string[];
  package?: string;
  owner?: string;
  status: string;
  tags: string[];
  entry: CollectionEntry<ArtifactCollection>;
}

function normalize(
  type: ArtifactType,
  entry: CollectionEntry<ArtifactCollection>,
): Artifact {
  const slug = entry.id.split('/')[0];
  const d = entry.data;
  return {
    type,
    collection: TYPE_TO_COLLECTION[type],
    slug,
    id: entry.id,
    url: withBase(`/catalog/${type}/${slug}`),
    title: d.title ?? d.name ?? slug,
    description: d.description,
    categories: d.categories ?? [],
    tools: d.tools ?? [],
    mcp: d.mcp ?? [],
    package: d.package,
    owner: d.owner,
    status: d.status ?? 'active',
    tags: d.tags ?? [],
    entry,
  };
}

export async function getAllArtifacts(): Promise<Artifact[]> {
  const all: Artifact[] = [];
  for (const type of Object.keys(TYPE_TO_COLLECTION) as ArtifactType[]) {
    const entries = await getCollection(TYPE_TO_COLLECTION[type]);
    for (const entry of entries) all.push(normalize(type, entry));
  }
  return all.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
}

/** Resolve uma referência de membro de pacote ("skill/notion-create-task") para um Artifact. */
export function resolveMember(
  ref: string,
  artifacts: Artifact[],
): Artifact | undefined {
  const [type, slug] = ref.split('/');
  return artifacts.find((a) => a.type === type && a.slug === slug);
}
