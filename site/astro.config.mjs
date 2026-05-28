// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Site and source-repository URLs. Defaults point to the production environment.
// To test on a fork, export PUBLIC_SITE_URL / PUBLIC_SITE_BASE / PUBLIC_REPO_URL.
const SITE = process.env.PUBLIC_SITE_URL ?? 'https://nstechhub.github.io';
const BASE = process.env.PUBLIC_SITE_BASE ?? '/ai-platform';
const REPO = process.env.PUBLIC_REPO_URL ?? 'https://github.com/nstechhub/ai-platform';

export default defineConfig({
  site: SITE,
  base: BASE,
  integrations: [
    starlight({
      title: 'nstech · AI Platform',
      tagline: 'Agents, Skills, Rules & Packages',
      description:
        "Internal registry of nstech's AI artifacts — categorized, packaged and searchable.",
      social: [{ icon: 'github', label: 'GitHub', href: REPO }],
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/space-grotesk',
        './src/styles/custom.css',
      ],
      // No themes: dark mode is fixed and the selector is removed.
      components: {
        ThemeSelect: './src/components/EmptyThemeSelect.astro',
        ThemeProvider: './src/components/ForceDarkTheme.astro',
      },
      // Single-language site in English (sets <html lang> and the Pagefind index language).
      locales: {
        root: { label: 'English', lang: 'en' },
      },
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'Catalog', link: '/catalog/' },
        { label: 'Packages', link: '/packages/' },
      ],
    }),
  ],
  vite: {
    define: {
      'import.meta.env.PUBLIC_REPO_URL': JSON.stringify(REPO),
    },
  },
});
