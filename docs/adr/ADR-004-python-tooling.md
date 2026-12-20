# ADR-004: Python tooling — uv, Python 3.12

- **Status:** accepted
- **Date:** 2026-12-20
- **Brick:** 0
- **Decided by:** Vedha Vishal (Claude as advisor)

## Context

The project depends on many libraries (API server, embedding models, vector DB client, PyTorch with CUDA). Installs must be identical on the laptop, in CI and on any server.

## Options considered

| Option | Pros | Cons |
|---|---|---|
| pip + venv + requirements.txt | Familiar, no extra tool | No full lockfile; transitive versions drift ("works on my machine"); slow |
| Poetry | Lockfile, packaging | Slower and heavier |
| **uv** | 10–100× faster installs; exact lockfile (`uv.lock`); installs and pins the Python version too | Newer tool |

## Decision

Use **uv** with `pyproject.toml` + `uv.lock`. Pin **Python 3.12** (`>=3.12,<3.13`).

## Why

- Reproducible builds from a lockfile.
- Python 3.12 rather than the newest (3.14 is on the machine): ML wheels (PyTorch/CUDA, some tokenizers) reach new Python versions late; 3.12 is the safe, widely supported choice.

## Consequences

- Run everything with `uv run …`; add libraries with `uv add …`.
- Revisit the Python pin when the core ML libraries support a newer version.

## Metrics

No measurable effect beyond reproducibility; not tracked.
