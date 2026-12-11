# AGENTS.md — aistudio-pstack-demo

This repository uses [pstack](https://github.com/michael-denyer/pstack-claude) (v0.9.185) for structured agent engineering workflows.

## Install pstack Locally

```bash
npx open-pstack --only claude,codex,skills
```

## Repository Integration Layout

- Model policy override sheet: `.claude/pstack-models.md`
- Project playbooks: `.agents/playbooks/`
- Project verification skill: `.agents/skills/verify-app/SKILL.md`
- Playbook & model validator: `npm run pstack:check`

## Operating Discipline

1. Enter `poteto-mode` for features, bug fixes, performance issues, refactoring, and PR preparation.
2. Apply matching project playbooks in `.agents/playbooks/` on top of bundled playbooks.
3. Verify every change with `npm run pstack:check` and project test suites before reporting done.
