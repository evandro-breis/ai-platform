# Governance

This document defines how the artifacts in this registry — **Agents**, **Skills**, **Rules**, **Packages** and **MCPs** — are governed.

Governance is intentionally lightweight and human-driven. Its goal is conceptual clarity, consistent quality, safe evolution and clear ownership.

## Core Principles

1. **Agents decide, Skills execute.** Agents carry persona, reasoning and boundaries; Skills carry concrete, single-purpose capabilities.
2. **Markdown is the source of truth.** The site only renders what is versioned in the repository.
3. **Clarity over cleverness.** Prefer the obvious form.
4. **Human review before automation.** Automated validation (the build) covers *form* — schema, taxonomy and MCP references; *intent* is the reviewer's job.

## Definitions

- **Agent** — *who* the AI is and *how* it behaves: identity, reasoning style, boundaries and refusal behavior. An Agent does not execute actions. Lives in `agents/`.
- **Skill** — *what* the AI can do: a single, reusable capability with clear inputs and outputs. A Skill has no persona or opinions. Lives in `skills/`.
- **Rule** — a constraint or standard that shapes how Agents and Skills behave (naming, security, style). Lives in `rules/`.
- **Package** — a manifest that bundles related artifacts (skills + agents) for reuse. Lives in `packages/`.
- **MCP** — a Model Context Protocol server an artifact can depend on. Lives in `mcp/`.

> One-line test: *"Is this deciding **how** to respond, or **doing** something concrete?"* Deciding → Agent. Doing → Skill.

## Ownership

Every artifact has an **owner** — the person or team responsible for review and maintenance. Record it in the `owner` field of the frontmatter. Ownership ensures accountability, consistency and long-term maintainability.

## Change Impact Levels

| Change | Impact |
|--------|--------|
| Typo / wording clarification | Low |
| New example | Low |
| New artifact (agent / skill / rule) | Medium |
| New package or MCP | Medium |
| Skill or Rule behavior change | High |
| Agent behavior change | High |

Higher-impact changes require more careful review.

## Deprecation

- Mark `status: deprecated` in the frontmatter and explain the reason + successor in the body.
- Removal requires prior notice in a separate PR.
- Silent behavior change is not allowed — switch to `status: draft` while reworking.

## Conflict Resolution

When disagreement occurs:
1. Favor conceptual correctness.
2. Prefer the least surprising behavior.
3. Defer to domain ownership.
4. Document the decision clearly.

## Enforcement

Governance is enforced by **PR review**. The build covers structural integrity (schema, taxonomy, MCP refs); everything else is human reading. Automation may be expanded later without changing these principles.
