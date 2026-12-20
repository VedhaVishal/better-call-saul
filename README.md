# Better Call Saul (codename)

Multi-tenant RAG over Indian legal documents that answers with citations, built one justified brick at a time.

- **Corpus:** Indian Supreme Court and High Court judgments, central statutes. 10K → 100K → 1M+ documents.
- **Targets:** retrieval + reranking p95 < 500 ms at 1M docs; time to first token p95 < 1.5 s; ~100 concurrent queries across 1000 tenants.
- **Method:** eval set first; every technique kept or dropped on before/after numbers; every choice recorded as a decision record.

Not legal advice. The system answers from its sources and says when they don't cover a question.

## Docs

- [Roadmap](docs/roadmap.md): bricks and the concepts each implements
- [Kanban](docs/kanban.md) and [progress log](docs/progress.md)
- [Decision records](docs/adr/)

## Dev

```powershell
uv sync
```

Code arrives in Brick 1.
