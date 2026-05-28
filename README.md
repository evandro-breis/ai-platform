# nstech · AI Platform

Internal registry of **Agents**, **Skills**, **Rules**, **Packages** and **MCPs** at nstech — versioned in Markdown/JSON and published as a browsable site.

> **Principle:** Agents decide; Skills execute.

## Where things live

| Folder | Contains |
|---|---|
| `agents/`, `skills/`, `rules/` | One directory per artifact, with the `.md` inside |
| `packages/` | Manifests that group artifacts into bundles |
| `mcp/` | MCP servers (one `server.json` per slug) |
| `taxonomy.yaml` | Categories and tools (source of the badges/filters) |
| `site/` | Astro/Starlight app that renders all of the above |

Repository documentation: [Contribution](docs/contribution.md), [Governance](docs/governance.md) and [Roadmap](docs/roadmap.md).

## Run locally

```bash
npm run install:site   # once, installs the site/ dependencies
npm run dev            # http://localhost:4321/ai-platform
npm run build          # static build in site/dist (validates frontmatter)
```

The root scripts just delegate to `site/`. That's why `npm install` at the root does nothing useful — use `install:site`.

## Add an artifact

1. Create the `<type>/<slug>/` folder and the file inside (see neighboring examples).
2. Fill in the frontmatter — the **canonical schema** is [`site/src/content.config.ts`](site/src/content.config.ts). Categories and tools must use slugs from [`taxonomy.yaml`](taxonomy.yaml).
3. Run `npm run build` locally — the build fails if frontmatter, MCP refs or taxonomy use an invalid slug.

## Roadmap (short)

- **CLI tooling** — scaffold an artifact from a template and run `validate` without spinning up Astro.
- **Kubernetes deploy** — an alternative to GitHub Pages for internal consumption (auth, private networks).
- **Marketplace** — install packages straight into Claude Code / Cursor without cloning the repo.

Details in [Roadmap](docs/roadmap.md).
