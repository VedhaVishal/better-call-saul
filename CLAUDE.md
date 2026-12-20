# Working on Better Call Saul

- Read `docs/kanban.md` and the top of `docs/progress.md` first: they are the shared state of the project.
- The owner makes every engineering decision. Present options (with pros/cons and a recommendation) and wait; don't pick silently.
- Every decision gets a record in `docs/adr/` from `TEMPLATE.md`, with before/after metrics when the brick lands.
- Update `docs/kanban.md` (cards + counts + date) and add a `docs/progress.md` entry on every change, minor or major.
- Eval first: from Brick 2 on, no technique is kept without numbers against the eval set.
- Python via uv (`uv add`, `uv run`). Data, indexes and model weights never go in git.
- Claude CLI is for offline dev/eval only, never in the request path (ADR-002).
- "Better Call Saul" is a codename: no AMC show logo, imagery or characters on the public site.
