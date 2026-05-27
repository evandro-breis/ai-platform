---
title: Contribuição
description: Como contribuir Agents, Skills, Rules e Pacotes para o registro — incluindo o frontmatter de metadados.
---

> Fonte canônica: [`docs/contribution.md`](https://github.com/nstechhub/ai-platform/blob/main/docs/contribution.md) no repositório.

Contribuições devem ser **claras**, **revisáveis** e **conceitualmente corretas**.

## Regras gerais

- Uma preocupação por pull request
- Prefira exemplos a explicações
- Sem segredos, tokens ou credenciais
- Mantenha as mudanças escopadas e intencionais
- Markdown é a fonte autoritativa

## Onde colocar cada artefato

| Tipo | Pasta | O que define |
|------|-------|--------------|
| Agent | `agents/<slug>/<slug>.md` | Identidade, raciocínio, limites, recusa |
| Skill | `skills/<slug>/<slug>.md` | Uma capacidade, entradas/saídas, exemplos |
| Rule | `rules/<slug>/<slug>.md` | Regras de engenharia que reviewers fazem cumprir |
| Pacote | `packages/<slug>/package.md` | Manifesto que reúne artefatos (skills + agents) |

## Frontmatter de metadados

Para aparecer corretamente no catálogo (categorias, filtros, busca), inclua no topo do `.md`:

```yaml
---
title: Nome legível do artefato
description: Uma frase clara sobre o que ele faz.   # obrigatório
categories: [productivity, security]                 # domínio — slugs de taxonomy.yaml
tools: [claude]                                       # ferramenta-alvo — slugs de taxonomy.yaml (opcional)
owner: nome-do-time
status: active                                        # active | draft | deprecated
tags: [opcional, para, busca]
package: notion-work-management                       # opcional — se pertence a um pacote
---
```

O **tipo** (agent/skill/rule) é inferido pela pasta, então não precisa repeti-lo.
As **categorias** (domínio: *o que* resolve) e as **ferramentas** (`tools` — *para qual* ambiente de IA se destina, ex.: `claude`, `copilot`, `cursor`) são eixos independentes e ambas usam slugs definidos em [`taxonomy.yaml`](https://github.com/nstechhub/ai-platform/blob/main/taxonomy.yaml).

## Manifesto de pacote

`packages/<slug>/package.md` declara os artefatos por referência `tipo/slug`:

```yaml
---
type: package
title: Notion Work Management
description: Conjunto coeso para gestão de trabalho no Notion.
categories: [productivity, notion]
tools: [claude]
members:
  - agent/notion-orchestrator
  - skill/notion-create-task
  - skill/notion-weekly-report
---
```

## Barra de qualidade

- Agents permanecem opinativos; Skills permanecem neutras
- Sem mistura de preocupações (Agents decidem, Skills executam)
- Prefira explícito a implícito
- Inclua exemplos (bons e ruins)
