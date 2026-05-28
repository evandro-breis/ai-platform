# Roadmap

Ideias em avaliação para o registro — CLI, deploy em Kubernetes, marketplace.

O registro hoje é Markdown + site estático em GitHub Pages. As ideias abaixo estão **em avaliação** — não há compromisso de prazo.

## Ferramentas CLI

Hoje, criar um artefato é "copiar a pasta vizinha e editar". Funciona com poucos artefatos; vai cansar a partir de algumas dezenas.

**O que avaliamos**

- `ai-platform new agent <slug>` / `new skill <slug>` — gera pasta + frontmatter mínimo a partir de template.
- `ai-platform validate` — roda as mesmas checagens do build (schema, taxonomia, refs MCP) sem precisar subir Astro.
- `ai-platform check-package <slug>` — confere coerência de um manifesto (todos os membros existem, MCPs declarados batem com os do pacote).

**Status:** proposto. Distribuição provável: `npx @nstech/ai-platform` para evitar instalar global.

## Deploy em Kubernetes

GitHub Pages atende leitura pública/anônima. Para **uso interno** com autenticação, redes privadas ou métricas, queremos um deploy alternativo do mesmo build.

**O que avaliamos**

- Mesma saída estática (`site/dist`) servida por nginx num pod do cluster interno.
- Autenticação via OIDC do provedor corporativo (Cloudflare Access ou proxy reverso).
- Promoção do build via GitOps — sem custom CI por destino.

**Status:** proposto. Discussão depende de definir o consumo (interno-only vs interno + público).

## Marketplace

A página de pacote hoje mostra o snippet, mas o usuário ainda precisa clonar o repo e copiar arquivos para o lugar certo do Claude Code / Cursor.

**O que avaliamos**

- Endpoint público com manifesto consumível por uma extensão de cliente — "instalar pacote X" baixa os arquivos do pacote e configura os MCPs.
- Equivalente a `pip install` para o registro: um comando, sem clone.
- Modelo de assinatura: pacote pode declarar versão semver (já temos o campo no schema, hoje não usado).

**Status:** proposto. Pré-requisito provável: CLI (acima) entregue primeiro, pois o cliente reusa a lógica de validação.
