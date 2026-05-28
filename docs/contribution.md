# Contribution Guide

How to add Agents, Skills, Rules, Packages and MCPs to the registry.

Contributions should be **clear**, **reviewable** and **conceptually correct**. The site build validates the frontmatter before publishing — a nonexistent category/tool/MCP slug breaks the build.

## Where each artifact goes

| Type | Path |
|------|------|
| Agent | `agents/<slug>/<slug>.md` |
| Skill | `skills/<slug>/<slug>.md` |
| Rule | `rules/<slug>/<slug>.md` |
| Package | `packages/<slug>/package.md` |
| MCP | `mcp/<slug>/server.json` |

The **type** is inferred from the folder. The `<slug>` is the artifact's ID — use kebab-case, no accents.

## Agents vs Skills

This distinction is the heart of the registry:

- An **Agent** answers *"how should the AI think and respond?"* — role, reasoning style, behavioral boundaries, refusal conditions. It must **not** contain tool usage, API calls, schemas or deterministic execution logic. If it performs an action, it does not belong in an agent.
- A **Skill** answers *"what can the AI do?"* — a single capability with expected inputs and outputs. It must **not** contain persona, tone or reasoning rules.

## Frontmatter

The **canonical schema** lives in [`site/src/content.config.ts`](../site/src/content.config.ts) (Zod). Schema changes start there; this guide does not duplicate the field list, to avoid drift.

Real, copyable example: [`skills/check-ai-usage/check-ai-usage.md`](../skills/check-ai-usage/check-ai-usage.md).

`categories` and `tools` reference slugs from [`taxonomy.yaml`](../taxonomy.yaml) — two independent axes (domain × target tool).

## Packages and MCPs

A **package** (`packages/<slug>/package.md`) lists its members by the `type/slug` pair, e.g.:

```yaml
members:
  - agent/<agent-slug>
  - skill/<skill-slug>
```

Artifacts and packages declare MCP dependencies via `mcp: [<slug>]`. The slug must exist as `mcp/<slug>/server.json`. Never put secrets in a `server.json` — use `${VAR}` placeholders in `env`.

## General rules

- One concern per pull request.
- No secrets, tokens or credentials.
- Prefer examples over long explanations.
- Markdown is the authoritative source.
- An agent/skill behavior change requires review; silent changes do not pass.

## Review checklist

**Agent**
- [ ] Clear role definition
- [ ] Explicit behavior and constraints (Do / Don't)
- [ ] Refusal behavior documented
- [ ] Examples included
- [ ] No execution logic present

**Skill**
- [ ] Single responsibility
- [ ] Purpose, inputs, outputs and constraints documented
- [ ] Examples included
- [ ] No agent-like behavior (persona/tone/reasoning)

## Before opening the PR

```bash
npm run build
```

The build validates frontmatter, taxonomy and MCP references. If it passes locally, it passes in CI.
