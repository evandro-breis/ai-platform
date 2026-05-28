// URL do repositório-fonte, injetada via vite.define a partir do astro.config.
// Usado para gerar links "Abrir no Git" e "Editar no GitHub" das páginas de artefato.
const REPO_URL = import.meta.env.PUBLIC_REPO_URL as string;
const REPO_BRANCH = 'main';

export function sourceUrl(path: string): string {
  return `${REPO_URL}/blob/${REPO_BRANCH}/${path}`;
}

export function editUrl(path: string): string {
  return `${REPO_URL}/edit/${REPO_BRANCH}/${path}`;
}
