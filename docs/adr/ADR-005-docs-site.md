# ADR-005: Public build log — Astro Starlight on Vercel

- **Status:** accepted
- **Date:** 2026-12-20
- **Brick:** 0 (site scaffold and deploy: Brick 0b)
- **Decided by:** Vedha Vishal (Claude as advisor)

## Context

How the system is built is part of the showcase: every decision record, the roadmap, the kanban board and the progress log should be readable as a public website that updates on every push.

## Options considered

| Option | Pros | Cons |
|---|---|---|
| **Astro Starlight** | Made for docs; markdown in, sidebar/search/dark mode out; static; native Vercel support | Less suited to a rich interactive app |
| Next.js + MDX | Most flexible; could host a live demo | Much more setup and upkeep for a docs site |
| MkDocs Material | Python-native, quick | Vercel has no native Python static build; needs a workaround |

## Decision

Astro Starlight, deployed on Vercel's free tier. The markdown in `docs/` stays the single source of truth; the site under `docs/site/` renders it.

## Why

Lowest effort for a professional docs site, and it keeps writing in plain markdown. A live demo, if built, is a separate app.

## Consequences

- The site build must pull in `docs/adr`, `docs/roadmap.md`, `docs/kanban.md` and `docs/progress.md` without duplicating them by hand.

## Brick 0b update (2026-12-20): how the site gets the docs

Starlight needs a `title` in each page's frontmatter; the source files use a `# Heading` instead.

| Option | Pros | Cons |
|---|---|---|
| **Build-time sync script** | Source files stay plain markdown that reads well on GitHub; one source of truth | A small script to maintain |
| Frontmatter in the source files | No script | GitHub shows the frontmatter as a table at the top of every file |

**Decision:** `docs/site/scripts/sync-docs.mjs` runs before every `dev` and `build`. It copies the docs into `src/content/docs/`, turns the first heading into the title, and orders ADRs by number. The copies are gitignored, so they can't drift from the source.

**Hosting:** the code is on a public GitHub repo; Vercel builds `docs/site` on every push to `main`.

## Metrics

Not tracked.
