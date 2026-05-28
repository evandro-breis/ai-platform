# Roadmap

Ideas under evaluation for the registry — CLI, Kubernetes deploy, marketplace.

The registry today is Markdown + a static site on GitHub Pages. The ideas below are **under evaluation** — no timeline commitment.

## CLI tooling

Today, creating an artifact means "copy the neighboring folder and edit it." That works with a handful of artifacts; it will get tiring past a few dozen.

**What we're evaluating**

- `ai-platform new agent <slug>` / `new skill <slug>` — scaffolds the folder + minimal frontmatter from a template.
- `ai-platform validate` — runs the same checks as the build (schema, taxonomy, MCP refs) without spinning up Astro.
- `ai-platform check-package <slug>` — verifies a manifest's coherence (all members exist, declared MCPs match the package's).

**Status:** proposed. Likely distribution: `npx @nstech/ai-platform` to avoid a global install.

## Kubernetes deploy

GitHub Pages serves public/anonymous reads well. For **internal use** with authentication, private networks or metrics, we want an alternative deploy of the same build.

**What we're evaluating**

- The same static output (`site/dist`) served by nginx in a pod on the internal cluster.
- Authentication via the corporate provider's OIDC (Cloudflare Access or a reverse proxy).
- Build promotion via GitOps — no custom CI per target.

**Status:** proposed. The discussion depends on defining the consumption model (internal-only vs internal + public).

## Marketplace

The package page today shows the snippet, but the user still has to clone the repo and copy files to the right place in Claude Code / Cursor.

**What we're evaluating**

- A public endpoint with a manifest consumable by a client extension — "install package X" downloads the package files and configures the MCPs.
- The equivalent of `pip install` for the registry: one command, no clone.
- A versioning model: a package can declare a semver version (the field already exists in the schema, unused today).

**Status:** proposed. Likely prerequisite: the CLI (above) delivered first, since the client reuses the validation logic.
