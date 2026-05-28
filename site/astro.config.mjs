// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// URLs do site e do repositório-fonte. Defaults apontam para o ambiente de produção.
// Para testar em um fork, exporte PUBLIC_SITE_URL / PUBLIC_SITE_BASE / PUBLIC_REPO_URL.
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
        'Registro interno de artefatos de IA da nstech — categorizados, empacotados e pesquisáveis.',
      social: [{ icon: 'github', label: 'GitHub', href: REPO }],
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/space-grotesk',
        './src/styles/custom.css',
      ],
      // Sem temas: modo escuro fixo e seletor removido.
      components: {
        ThemeSelect: './src/components/EmptyThemeSelect.astro',
        ThemeProvider: './src/components/ForceDarkTheme.astro',
      },
      // Site monolíngue em pt-BR (define <html lang> e o idioma do índice Pagefind).
      locales: {
        root: { label: 'Português', lang: 'pt-BR' },
      },
      sidebar: [
        { label: 'Início', link: '/' },
        { label: 'Catálogo', link: '/catalog/' },
        { label: 'Pacotes', link: '/packages/' },
      ],
    }),
  ],
  vite: {
    define: {
      'import.meta.env.PUBLIC_REPO_URL': JSON.stringify(REPO),
    },
  },
});
