# Roadmap: bricks and the concepts they implement

Each brick ends with: working code, before/after numbers against the eval set (from Brick 2 on), a decision record for every choice made, and updates to the kanban board and progress log.

Concepts follow the sections of [ai-system-design](https://github.com/amitshekhariitbhu/ai-system-design). Every section is either placed in a brick or listed under "Not applicable" with a reason.

The order is a plan, not a contract: evidence from the eval set can reorder bricks, and any reorder gets its own decision record.

| Brick | Goal | ai-system-design concepts | Done when |
|---|---|---|---|
| **0** Foundation | Repo, scope, targets, tracking | How to Solve Any AI System Design Problem (Steps 1–2: requirements, objective), Back-of-the-envelope Estimation | ADR-000 to ADR-005 written; kanban and progress log live |
| **0b** Docs site | Public build log on Vercel | — | Starlight site renders `docs/` and deploys on push |
| **1** Naive RAG on ~10K docs | End-to-end baseline: ingest → chunk → embed → retrieve → answer with citations | Document Parsing and Ingestion, Chunking Strategies, Embeddings Pipeline, Choosing an Embedding Model, Vector Database, Inference Server, Choosing an Inference Engine, Structured Output | A question returns a cited answer from local models only |
| **2** Eval harness + baseline | Measure before optimising | Evaluation Pipeline, LLM as a Judge, Step 6: Evaluation | Golden question set; recall@k, MRR, faithfulness, citation accuracy reported for Brick 1 |
| **3** Retrieval quality | Better retrieval, proven by the eval | Hybrid Search, Reranking, Query Transformation with HyDE, ColBERT and Late Interaction (experiment), Matryoshka Embeddings | Each technique kept or dropped on its eval numbers |
| **4** Scale to 100K → 1M | Index and ingestion that hold up at size | Vector Index Types, Quantization (embeddings), Embedding Cache, Async Processing for Long AI Tasks, Message Queues, GPU/Token/Cost Estimation | 1M docs indexed; retrieval p95 measured |
| **5** Serving API | A real service, not a script | Streaming Responses (SSE), Context Window Management (lost in the middle, truncation, context engineering), Prompt Management, Fault Tolerance (timeouts, retries, fallback models, graceful degradation, output validation), Prefill and Decode, TTFT / TPS | Streaming API with timeouts and fallback; TTFT measured |
| **6** Multi-tenancy + gateway | 1000 isolated tenants | Multi-Tenancy, AI Gateway, Rate Limiting (TPM, RPM, concurrency, cost-based), Data Privacy and Compliance (PII redaction, data residency, audit logs) | Tenant A can never retrieve tenant B's documents (tested); per-tenant limits enforced |
| **7** Performance + load | Hit the latency targets under load | Caching (semantic, prompt, KV, embedding), Load Balancing for LLM Servers, Auto Scaling for AI, Throughput | Load test at ~100 concurrent queries; retrieval p95 < 500 ms, TTFT p95 < 1.5 s |
| **8** Agentic RAG | Multi-step questions the eval shows failing | Agentic RAG, AI Agents (five core parts, failure modes, loop engineering), Tool Calling, GraphRAG (citation graph between judgments), Vectorless RAG (statute section lookup), Memory for AI Agents, MCP (expose search as an MCP server), Multi-Agent Systems (only if justified), AI Orchestration vs AI Agents | Multi-step eval subset improves with numbers; agent cost and latency reported |
| **9** Guardrails + observability | Safe and debuggable | Guardrails (input/output), Prompt Injection, AI Red Teaming, Observability in AI Systems, Cost Optimization | Tracing per request; injection test suite; cost per query dashboard |
| **10** Routing + cascade | Cheap model first, escalate when unsure | LLM Routing, Fallback Models, Cost Optimization (1: cheaper model) — see ADR-003 | Own classifier vs Jev benchmarked; share served by 3B and cost saved reported |
| **11** Fine-tuning + distillation | Fine-tuned 3B for grounded, cited answers | Fine-Tuning Infrastructure (training data pipeline, experiment tracking, model registry, evaluation), Model Distillation, Programmatic Prompting with DSPy (compare against fine-tuning) | Fine-tuned 3B beats the base 3B on the eval set |
| **12** Inference optimization | Faster local serving | Quantization (model), Continuous Batching, Speculative Decoding, Mixture of Experts (30B-A3B experiment), Flash Attention, Grouped Query Attention, Test-time Compute | Tokens/s and TTFT before/after on the same hardware |
| **13** Case study write-up | Tell the story | Step 7–8: Deployment, Monitoring; Real-World Case Studies (as format) | Docs site has an end-to-end architecture page and results summary |

## Not applicable (and why)

| Concept | Reason |
|---|---|
| Multimodal Systems, Voice and Realtime APIs, Computer Use and Browser Agents | Text-only legal QA |
| AI Hardware (TPU, LPU), Tensor / Pipeline Parallelism, Prefill-Decode Disaggregation | Single consumer GPU; covered as theory in the docs, not built |
| LLM Watermarking | Not relevant to a QA tool |
| A2A (Agent2Agent) | Only if Brick 8 ends up multi-agent across services |
| Edge AI and On-Device Inference | Local serving already covers this in spirit |
| Agent Skills | Claude-specific packaging; not part of this system |
