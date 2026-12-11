# aistudio-pstack-demo

This repository integrates [pstack](https://github.com/michael-denyer/pstack-claude) (v0.9.185) for disciplined, verified AI-assisted engineering.

## Model Policy Override

@.claude/pstack-models.md

## Standing Engineering Rules

1. Route non-trivial tasks through `poteto-mode` and match the task to a bundled playbook (`bug-fix`, `feature`, `perf-issue`, `refactoring`, `investigation`, `opening-a-pr`, etc.) plus project playbooks under `.agents/playbooks/`.
2. Copy playbook steps into the task list verbatim before writing code; never drop a step silently (mark skipped steps with `skip: <reason>`).
3. Before modifying `.agents/playbooks/`, validate anchor integrity via `npm run pstack:check`.
4. Prove every change on the real surface: run `npm test`, `npm run lint`, and `npm run build` before reporting completion.
5. Keep code concise, typed, and free of AI slop (`unslop` / `deslop`).
