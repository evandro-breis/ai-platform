# AI Agents & Skills Registry

This repository is the internal registry for **AI Agents** and **AI Skills**.

At this stage, **both Agents and Skills are defined exclusively as Markdown (`.md`) files**.
The focus is on clarity, shared understanding, and high-quality prompts — **not tooling or automation**.
Skills with .yml extension are allowed to be contributed.

---

## Core Concepts (Read This First)

### 🧠 What is an Agent?

An **Agent defines *who* the AI is and *how* it behaves**.

An Agent is responsible for:
- Identity / role (e.g. Architect, Support Analyst)
- Reasoning style and tone
- Boundaries and constraints
- Refusal behavior
- Decision-making in ambiguous situations
- Orchestrating which skills to use (conceptually)

An Agent **does not execute actions**.
It can reason, explain, and decide — but it does not “do”.

> If all skills were removed, an Agent could still talk intelligently.

---

### 🛠️ What is a Skill?

A **Skill defines *what* the AI can do**.

A Skill is responsible for:
- A single, well-defined capability
- Clear input → output behavior
- Deterministic or structured responses when possible
- Examples of correct and incorrect usage
- Limitations and error cases

A Skill **does not have a persona or opinions**.
It executes a capability when invoked by an Agent.

> If all agents were removed, skills would do nothing on their own.

---

## One-Line Rule (Anti-Confusion)

> **Agents decide. Skills execute.**

If you’re unsure where something belongs, ask:
> “Is this deciding *how* to respond, or *doing* something concrete?”

---

## Repository Structure

Artifacts are plain Markdown files organized into **typed folders** (classification) and enriched with
**frontmatter metadata** (categorization). Related artifacts can be grouped into **packages**.

```text
ai-platform/
  README.md
  taxonomy.yaml                 # canonical categories + target tools (slug, label, color, icon)

  agents/                       # "who the AI is" — one folder per agent
    platform-architect/platform-architect.md
    security-reviewer/security-reviewer.md
    notion-orchestrator/notion-orchestrator.md
  skills/                       # "what the AI can do" — one folder per skill
    check-ai-usage/check-ai-usage.md
    summarize-document/summarize-document.md
    notion-create-task/notion-create-task.md
    notion-weekly-report/notion-weekly-report.md
  rules/                        # engineering rules reviewers enforce
    dotnet-naming/dotnet-naming.md
    secure-coding/secure-coding.md
  packages/                     # cohesive bundles (may mix skills + agents)
    notion-work-management/package.md   # manifest listing members
  mcp/                          # MCP server registry — one folder per server
    notion/server.json          # connection config + catalog metadata
    filesystem/server.json

  docs/
    contribution.md
    governance.md

  site/                         # Astro + Starlight documentation site (browse/search/filter)
```

### Metadata (frontmatter)

Every artifact carries frontmatter so it shows up correctly in the catalog (categories, filters, search):

```yaml
---
title: Check AI Usage
description: One clear sentence about what it does.   # required
categories: [observability, productivity]            # domain — slugs from taxonomy.yaml
tools: [claude]                                       # target tool — slugs from taxonomy.yaml (optional)
mcp: [filesystem]                                     # MCP servers this artifact depends on (optional)
owner: platform-team
status: active                                        # active | draft | deprecated
tags: [copilot, telemetry]
package: notion-work-management                       # optional, if part of a package
---
```

The **type** (agent / skill / rule) is inferred from the folder. **Categories** must use slugs defined in
`taxonomy.yaml`. A **package** manifest (`packages/<slug>/package.md`) lists members by `type/slug` reference.

**MCP servers** are registered under `mcp/<slug>/server.json` (the standard `mcpServers` connection config plus
catalog metadata). Artifacts and packages declare dependencies via `mcp: [<slug>]`; the site build **fails** if a
reference points to a server that isn't registered.

### Documentation site

A Starlight (Astro) site in `site/` reads these Markdown files directly and provides a branded,
searchable, filterable catalog. To run it locally:

```bash
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into site/dist (validates all frontmatter)
```
