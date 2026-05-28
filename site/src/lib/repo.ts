// Source repository URL, injected via vite.define from astro.config.
// Used to generate the "Open in Git" and "Edit on GitHub" links on artifact pages.
const REPO_URL = import.meta.env.PUBLIC_REPO_URL as string;
const REPO_BRANCH = 'main';

export function sourceUrl(path: string): string {
  return `${REPO_URL}/blob/${REPO_BRANCH}/${path}`;
}

export function editUrl(path: string): string {
  return `${REPO_URL}/edit/${REPO_BRANCH}/${path}`;
}
