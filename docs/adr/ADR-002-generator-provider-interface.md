# ADR-002: Answer generation behind a provider interface

- **Status:** accepted
- **Date:** 2026-12-20
- **Brick:** 0
- **Decided by:** Vedha Vishal (Claude as advisor)

## Context

The answer model will change over time: a local baseline, a fine-tuned small model, a bigger model for hard questions. The hosted Claude API is costly for a personal project. Calling Claude Code's CLI (`claude -p`) from the app was considered.

## Options considered

| Option | Pros | Cons |
|---|---|---|
| Claude CLI as the serving backend | No API bill | Seconds of process start-up per call, one request at a time, rate-limited; breaks TTFT and concurrency targets; a personal subscription covers your own use, not serving other users |
| Claude API from day one | Best answer quality | Cost; not needed for a baseline |
| Fine-tuned model as the Brick 1 generator | Cheap | No training data or baseline to beat yet |
| **Local small model via llama.cpp/Ollama, behind an interface** | Free, real serving path, swappable | Weaker answers than a frontier model |

## Decision

- All answer generation goes through one `Generator` interface (generate + stream, with model name, token counts and latency recorded).
- Brick 1 implementation: a local 3–4B model via Ollama (ADR-001).
- Claude CLI is used only for **offline development work** run by the owner: generating evaluation questions, LLM-as-judge scoring, critiquing samples. It is never in the request path.
- The big-model tier is a slot in the interface: "API model in deployment".

## Why

The interface makes routing (ADR-003) and fine-tuning drop-in changes instead of rewrites, and keeps the request path free of anything that can't meet the latency or concurrency targets.

## Consequences

- Before training a model on Claude outputs (distillation), check Anthropic's terms.
- Each implementation must report the same metrics so routing can compare them.

## Metrics

| Metric | Before | After | How measured |
|---|---|---|---|
| Faithfulness / citation accuracy per generator | n/a | | eval harness, Brick 2 |
| TTFT and tokens/s per generator | n/a | | benchmark, Brick 1 |
