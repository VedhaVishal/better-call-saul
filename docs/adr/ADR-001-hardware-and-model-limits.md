# ADR-001: Hardware and local model limits

- **Status:** accepted
- **Date:** 2026-12-20
- **Brick:** 0
- **Decided by:** Vedha Vishal (Claude as advisor)

## Context

Development and local serving run on a laptop: **NVIDIA RTX 3060, 6 GB VRAM, 16 GB system RAM** (the AMD integrated GPU with 500 MB is ignored). The RAG server needs an embedding model, a reranker and an answer model loaded at once.

Three techniques that are often confused:

| Technique | What it does | Weights used per token | Effect |
|---|---|---|---|
| Quantization | Stores each weight in fewer bits (16 → 4) | All | ~4× less memory, small quality loss |
| Layer offloading (AirLLM) | Loads one layer at a time from disk | All | Fits huge models in tiny VRAM, but reads the whole model from disk for every token |
| Mixture of Experts (MoE) | Router picks a few experts per token; architecture, not a trick | Few (e.g. 3B of 30B) | Small-model speed, but all weights must stay in fast memory |

## Options considered

| Option | Pros | Cons |
|---|---|---|
| 70B via AirLLM | Big-model quality | A 4-bit 70B model is ~35 GB read from SSD per token: ~10+ s/token. Unusable for serving; inference only (no fine-tuning) |
| MoE 30B-A3B (e.g. Qwen3-30B-A3B) | Better than 3B at near-3B speed | ~17–18 GB at 4-bit; doesn't fit 6 GB VRAM + 16 GB RAM minus the OS. 3-bit (~14 GB) is a possible later experiment |
| Dense 7–8B at 4-bit (~5 GB) | Best quality that fits in VRAM | Fills the GPU; no room for embedder + reranker at the same time |
| **Dense 3–4B at 4-bit (~2.5 GB)** | Leaves VRAM for embedder + reranker; fast; fine-tunable locally with QLoRA | Weaker on multi-document reasoning and long context |

## Decision

Baseline local answer model: a **3–4B instruct model, 4-bit quantized (GGUF)**, served by llama.cpp/Ollama. Candidates: Qwen2.5-3B, Llama-3.2-3B, Phi-4-mini. The exact model is chosen in Brick 1 by quick eval.

## Why

A RAG model doesn't need to *know* the law; retrieval supplies it. Its job is reading passages, answering from them and citing them. A small model can do that for simple questions, and the eval set will show where it can't. That gap is what routing (ADR-003) and fine-tuning address.

## Consequences

- Hard multi-document questions need a bigger model tier (ADR-002, ADR-003).
- Fine-tuning a 3B model with QLoRA works locally; a 7B model needs Colab/Kaggle.
- The 30B MoE experiment stays on the backlog.

## Metrics

| Metric | Before | After | How measured |
|---|---|---|---|
| VRAM in use (answer model + embedder + reranker) | n/a | | nvidia-smi, Brick 1 |
| Tokens/s of answer model | n/a | | benchmark, Brick 1 |
