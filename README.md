# nstech · AI Platform

Registro interno de **Agents**, **Skills**, **Rules**, **Pacotes** e **MCPs** da nstech — versionados em Markdown/JSON e publicados num site navegável.

> **Princípio:** Agents decidem; Skills executam.

## Onde está o quê

| Pasta | Contém |
|---|---|
| `agents/`, `skills/`, `rules/` | Um diretório por artefato, com o `.md` dentro |
| `packages/` | Manifestos que agrupam artefatos em bundles |
| `mcp/` | Servidores MCP (`server.json` por slug) |
| `taxonomy.yaml` | Categorias e ferramentas (fonte das badges/filtros) |
| `site/` | App Astro/Starlight que renderiza tudo isso |

Documentação do repositório: [Contribuição](docs/contribution.md), [Governança](docs/governance.md) e [Roadmap](docs/roadmap.md).

## Rodar localmente

```bash
npm run install:site   # uma vez, instala as deps do site/
npm run dev            # http://localhost:4321/ai-platform
npm run build          # build estático em site/dist (valida frontmatter)
```

Os scripts da raiz só delegam para `site/`. Por isso `npm install` na raiz não faz nada útil — use `install:site`.

## Adicionar um artefato

1. Crie a pasta `<tipo>/<slug>/` e o arquivo dentro (veja exemplos vizinhos).
2. Preencha o frontmatter — o **schema canônico** é [`site/src/content.config.ts`](site/src/content.config.ts). Categorias e tools devem usar slugs do [`taxonomy.yaml`](taxonomy.yaml).
3. `npm run build` localmente — o build falha se frontmatter, MCP refs ou taxonomia tiverem slug inválido.

## Roadmap (curto)

- **Ferramentas CLI** — gerar artefato a partir de template e rodar `validate` sem subir Astro.
- **Deploy em Kubernetes** — alternativa ao GitHub Pages para consumo interno (auth, redes privadas).
- **Marketplace** — instalar pacotes direto em Claude Code / Cursor sem clonar o repo.

Detalhes em [Roadmap](docs/roadmap.md).
