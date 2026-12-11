---
extends: feature
when: Adding or updating features in aistudio-pstack-demo (UI workbenches, pstack validators, or GitHub API routes).
---

# Project Feature Playbook (aistudio-pstack-demo)

- **After** "Trace the affected subsystem." Check whether pure domain logic belongs under `src/pstack/` or `server/` so it stays decoupled from React components and testable via `node:test`.
- **After** "Verify on the matching surface." Run `npm test`, `npm run lint`, `npm run build`, and `npm run pstack:check`, and record the observed output in the final summary.
- **Before** "Run **Opening a PR**." Ensure `.claude/pstack-models.md` and `.agents/playbooks/` contain no broken anchors or undeclared model slugs.
