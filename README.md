# aistudio-pstack-demo

基于 michael-denyer/pstack-claude 接入的严谨工程化 AI 协作示范仓库

## Upstream Integration

- Upstream Port: [michael-denyer/pstack-claude](https://github.com/michael-denyer/pstack-claude) (`v0.9.185`, MIT)
- Configured Harnesses: `claude, codex, skills`

## Quick Start

1. Install pstack into your local AI coding harness (Node 20+):

```bash
npx open-pstack --only claude,codex,skills
```

2. Validate the repository's pstack configuration and playbook anchors:

```bash
npm run pstack:check
```

3. Start working in `poteto-mode`:

```text
Use poteto-mode to implement a new feature with full verification.
```

## Integrated Files

| Path | Purpose |
| --- | --- |
| `CLAUDE.md` | Wires `@.claude/pstack-models.md` and standing `poteto-mode` rules for Claude Code |
| `AGENTS.md` | Cross-harness guide for Codex, Pi, Gemini CLI, OpenCode, and Copilot |
| `.claude/pstack-models.md` | Project-level 12-role model & reasoning effort override sheet |
| `.agents/playbooks/demo-feature.md` | Extends bundled `feature` playbook with anchored project rules |
| `.agents/playbooks/demo-bug-fix.md` | Extends bundled `bug-fix` playbook with failing-test-first rule |
| `.agents/skills/verify-app/SKILL.md` | Project-local verification skill |
| `scripts/check-pstack.mjs` | Zero-dependency validator for model slugs and playbook anchors |
