# Kanban

Updated on every minor and major change. Last update: 2026-12-20.

**Counts:** Backlog 13 · Next 1 · In progress 1 · Done 1

## In progress

- **Brick 0b: Docs site.** Starlight site in `docs/site/` built and checked locally (11 pages). Remaining: push to the public GitHub repo, import into Vercel.

## Next

- **Brick 1: Naive RAG on ~10K docs.** Decisions due: dataset source and subset, parser, chunking, embedding model, vector DB, answer model.

## Backlog

- **Brick 2: Eval harness + baseline.** Golden question set; recall@k, MRR, faithfulness, citation accuracy.
- **Brick 3: Retrieval quality.** Hybrid search, reranking, HyDE, ColBERT experiment.
- **Brick 4: Scale to 100K → 1M.** Index types, embedding quantization, async ingestion.
- **Brick 5: Serving API.** SSE streaming, context management, fault tolerance.
- **Brick 6: Multi-tenancy + gateway.** Isolation, rate limits, PII, audit logs.
- **Brick 7: Performance + load.** Caching, load test at ~100 concurrent.
- **Brick 8: Agentic RAG.** Tool calling, citation graph, MCP server.
- **Brick 9: Guardrails + observability.** Injection tests, tracing, cost per query.
- **Brick 10: Routing + cascade.** Own classifier vs Jev (ADR-003).
- **Brick 11: Fine-tuning + distillation.** QLoRA on 3B for grounded, cited answers.
- **Brick 12: Inference optimization.** Batching, speculative decoding, MoE experiment.
- **Brick 13: Case study write-up.**
- **Idea:** 30B MoE at 3-bit with RAM offload (ADR-001).

## Done

- **Brick 0: Foundation** (2026-12-20). Repo, uv + Python 3.12, ADR template, ADR-000 to ADR-005, roadmap, kanban, progress log.
