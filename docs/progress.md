# Progress log

Newest first. One entry per change, minor or major: what changed, why, and what's next.

## 2026-12-20 — Brick 0b: Docs site (in progress)

**Done**
- Scaffolded Astro Starlight in `docs/site/` (Astro 7, Starlight 0.43); removed the template pages.
- `scripts/sync-docs.mjs` copies `docs/` into the site before each build and turns each `# Heading` into the page title (decision added to ADR-005). Generated copies are gitignored.
- Landing page, sidebar (Overview, Roadmap, Kanban, Progress log, Decision records), search.
- Built and checked locally: 11 pages.

**Next:** push to the public GitHub repo `VedhaVishal/better-call-saul`, then import it into Vercel with root directory `docs/site`.

## 2026-12-20 — Brick 0: Foundation

**Done**
- Created the repo with uv (Python 3.12) and the folder layout: `src/bcs`, `eval`, `data` (gitignored), `docs/adr`, `docs/site`.
- Decision records:
  - ADR-000 scope and targets: Indian legal corpus, 10K → 100K → 1M docs, 1000 tenants / ~100 concurrent, latency split by stage, eval first.
  - ADR-001 hardware limits: RTX 3060 6 GB + 16 GB RAM, 3–4B 4-bit baseline; AirLLM and 30B MoE rejected for serving.
  - ADR-002 provider interface: local Ollama model in Brick 1; Claude CLI for offline dev/eval only.
  - ADR-003 routing and cascade (proposed): own classifier vs Jev, cheap checks online, critic offline.
  - ADR-004 uv + Python 3.12.
  - ADR-005 Astro Starlight on Vercel.
- Roadmap mapping every ai-system-design section to a brick, or to "not applicable" with a reason.
- Kanban board and this log.

**Next:** Brick 0b, docs site scaffold and Vercel deploy.
