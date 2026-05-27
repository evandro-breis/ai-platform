// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  // Project page do GitHub Pages.
  // TESTE: repo evandro-breis/ai-platform → https://evandro-breis.github.io/ai-platform/
  // Para produção, trocar `site` de volta para 'https://nstechhub.github.io'.
  site: 'https://evandro-breis.github.io',
  base: '/ai-platform',
  integrations: [
    starlight({
      title: 'nstech · AI Platform',
      tagline: 'Agents, Skills, Rules & Packages',
      description:
        'Registro interno de artefatos de IA da nstech — categorizados, empacotados e pesquisáveis.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          // TESTE: repo do deploy de validação. Para produção, voltar para 'https://github.com/nstechhub/ai-platform'.
          href: 'https://github.com/evandro-breis/ai-platform',
        },
      ],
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
        {
          label: 'Guias',
          items: [
            { label: 'Governança', link: '/guides/governance/' },
            { label: 'Contribuição', link: '/guides/contribution/' },
          ],
        },
      ],
    }),
  ],
});
