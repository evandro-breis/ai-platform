# Contribuição

Como adicionar Agents, Skills, Rules, Pacotes e MCPs ao registro.

Contribuições devem ser **claras**, **revisáveis** e **conceitualmente corretas**. O build do site valida o frontmatter antes de publicar — slug de categoria/tool/MCP inexistente derruba o build.

## Onde colocar cada artefato

| Tipo | Caminho |
|------|---------|
| Agent | `agents/<slug>/<slug>.md` |
| Skill | `skills/<slug>/<slug>.md` |
| Rule | `rules/<slug>/<slug>.md` |
| Pacote | `packages/<slug>/package.md` |
| MCP | `mcp/<slug>/server.json` |

O **tipo** é inferido pela pasta. O `<slug>` é o ID do artefato — use kebab-case, sem acentos.

## Frontmatter

O **schema canônico** vive em [`site/src/content.config.ts`](../site/src/content.config.ts) (Zod). Mudanças no schema partem de lá; este guia não duplica a lista de campos para evitar drift.

Exemplo real, copiável: [`skills/check-ai-usage/check-ai-usage.md`](../skills/check-ai-usage/check-ai-usage.md).

`categories` e `tools` referenciam slugs do [`taxonomy.yaml`](../taxonomy.yaml) — dois eixos independentes (domínio × ferramenta-alvo).

## Pacotes e MCPs

- Pacote (`packages/<slug>/package.md`) lista membros pelo par `tipo/slug` — ex.: `agent/notion-orchestrator`.
- Artefatos e pacotes declaram dependências MCP via `mcp: [<slug>]`. O slug precisa existir em `mcp/<slug>/server.json`.

Exemplos vivos: [pacote `notion-work-management`](../packages/notion-work-management/package.md) e [MCP `notion`](../mcp/notion/server.json).

## Regras gerais

- Uma preocupação por pull request.
- Sem segredos, tokens ou credenciais — use `${VAR}` no `env` do MCP.
- Prefira exemplos a explicações longas.
- Mudança de comportamento de agent/skill exige revisão; mudança silenciosa não passa.

## Antes de abrir o PR

```bash
npm run build
```

O build valida frontmatter, taxonomia e referências de MCP. Se passar local, passa no CI.
