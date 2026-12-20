# ADR-000: Scope, corpus and service targets

- **Status:** accepted
- **Date:** 2026-12-20
- **Brick:** 0
- **Decided by:** Vedha Vishal (Claude as advisor)

## Context

Better Call Saul (codename) is a portfolio project to show AI-engineering depth: a question-answering system over a large legal corpus that cites its sources. A legal domain makes citation accuracy and grounding non-negotiable, which forces real retrieval and evaluation work instead of a thin LLM wrapper.

## Options considered

**Corpus**

| Option | Pros | Cons |
|---|---|---|
| Indian law (Supreme Court + High Court judgments, central statutes) | Open bulk datasets; 1M+ judgments available; fits the Indian job market | Messy PDFs/OCR, mixed English/Hindi, less prior benchmark work |
| US case law (CourtListener, Caselaw Access Project) | Millions of clean opinions; existing legal-RAG benchmarks | Less relevant to the target job market |
| Multi-jurisdiction | Bigger scale story | Harder evaluation and metadata design; scope risk |

**Load target**

| Option | Pros | Cons |
|---|---|---|
| 1000 tenants, ~100 concurrent queries | Realistic SaaS shape; testable on modest hardware | Smaller headline number |
| 1000 concurrent users | Big headline | Forces horizontal scaling and queueing as core work before the RAG itself is good |

## Decision

1. **Corpus:** Indian law. Start at ~10K documents, grow to 100K, design for 1M+.
2. **Tenancy:** 1000 tenants. A shared public legal corpus plus private documents per tenant, isolated from each other.
3. **Load:** ~100 concurrent queries.
4. **Latency targets, split by stage** (a single "p95 < 500 ms" is impossible for a full LLM answer):

| Stage | Target |
|---|---|
| Retrieval + reranking | p95 < 500 ms at 1M docs |
| Time to first token (TTFT) | p95 < 1.5 s |
| Full answer | measured and reported, no fixed target |

5. **Quality first:** an evaluation set (retrieval recall@k, answer faithfulness, citation accuracy) is built before any optimisation, agent or fine-tune. Every later brick reports before/after numbers against it.

## Why

- Splitting latency by stage gives targets that are honest and measurable; the retrieval target is the impressive, engineering-controlled one.
- "1000 tenants, ~100 concurrent" matches how B2B legal tools are actually used and can be load-tested on one machine.
- Eval-first means every later decision has evidence behind it.

## Non-goals (for now)

- Giving legal advice. The system answers from sources and cites them; it says when the sources don't cover a question.
- Hindi / regional-language answering (revisit after the English baseline).
- A production UI. A minimal demo comes late; the docs site is the showcase.

## Consequences

- Ingestion must handle PDF/OCR noise and rich metadata (court, date, bench, citations).
- Tenant isolation becomes its own decision (collections vs namespaces vs metadata filters).
- Embedding 1M documents on a laptop GPU takes days; how to scale ingestion is a later decision.

## Metrics

| Metric | Before | After | How measured |
|---|---|---|---|
| Retrieval p95 | n/a | | load test, Brick 7 |
| TTFT p95 | n/a | | load test, Brick 7 |
| Recall@10, faithfulness, citation accuracy | n/a | | eval harness, Brick 2 |
