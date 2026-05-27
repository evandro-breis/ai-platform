// Repositório fonte dos artefatos — usado para os links "Abrir no Git".
// TESTE: evandro-breis. Para produção, trocar para nstechhub/ai-platform.
export const REPO_URL = 'https://github.com/evandro-breis/ai-platform';
export const REPO_BRANCH = 'main';

/** URL do arquivo-fonte no GitHub, ex.: sourceUrl('skills/x/x.md'). */
export function sourceUrl(path: string): string {
  return `${REPO_URL}/blob/${REPO_BRANCH}/${path}`;
}
