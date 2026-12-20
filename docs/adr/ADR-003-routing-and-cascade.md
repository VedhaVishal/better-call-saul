# ADR-003: Model routing and answer checking (cascade)

- **Status:** proposed (decide in the routing brick, with eval data)
- **Date:** 2026-12-20
- **Brick:** 10 (planned)
- **Decided by:** Vedha Vishal (Claude as advisor)

## Context

Most questions are simple (answered by one or two passages); some need reasoning across several judgments. Sending everything to a big model wastes money; sending everything to the 3B model loses quality. An answer critic was also proposed.

## Proposed design: a cascade

```
question
  → router (difficulty + retrieval confidence)
      simple  → fine-tuned 3B answers
      complex → big model answers
  → cheap checks on every answer (milliseconds):
      - does each cited passage exist in what was retrieved?
      - does the passage support the sentence that cites it? (entailment check)
  → check fails → escalate to big model
offline: big model critiques ~5% of answers → monitoring + training data for the next 3B fine-tune
```

**Router inputs:** query length; entity counts from NER (cases, sections, acts); multi-step cues ("compare", "overruled"); retrieval confidence (top reranker score, gap between first and second, number of distinct judgments in top-k).

**Router labels:** run both models on the eval set; label a question "simple" where the 3B answer passes.

## Options to benchmark

| Option | Pros | Cons |
|---|---|---|
| Own classifier (logistic regression or small fine-tuned encoder) | Millisecond latency, runs locally, explainable features, no data leaves the system | Needs labels (which the eval set provides) |
| Jev (TypeSafe AI's decision-only model with calibrated confidence) | Calibrated probabilities; thresholds map directly to escalation | Independent evals: yes/no outputs need per-task threshold tuning, fine-grained/rubric judgments weaker, choices not auditable; if hosted only, tenant data leaves the system and adds a network hop |

Compare on: routing accuracy, calibration (expected calibration error), p95 latency, cost per 1K queries, data residency.

## Why not a big-model critic on every answer

The critic must read the same context plus the answer, so it costs about as much as the big model answering. That cancels the savings from routing and adds seconds of latency. Cheap checks run online; the expensive critic runs offline on a sample.

## Consequences

- Needs the eval harness (Brick 2) and a fine-tuned 3B (Brick 11) first.
- The offline critique loop is a data flywheel: critiques become training data.

## Metrics

| Metric | Before | After | How measured |
|---|---|---|---|
| Share of queries served by 3B | 0% | | router logs |
| Quality vs always-big-model | n/a | | eval harness |
| Cost per 1K queries | n/a | | token accounting |
