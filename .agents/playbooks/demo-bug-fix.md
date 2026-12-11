---
extends: bug-fix
when: Fixing bugs in aistudio-pstack-demo (pstack parser/validator, OAuth callback flow, or UI state regressions).
---

# Project Bug-Fix Playbook (aistudio-pstack-demo)

- **After** "Reproduce it yourself on the matching surface via the driver skill (Non-negotiables), even when a debug or instrumentation protocol says to ask the user to reproduce." Add a failing `node:test` case in `src/pstack/engine.test.ts` or `server/oauthHelpers.test.ts` before changing implementation code.
- **After** "Verify on the same surface. The original repro now passes." Run `npm test && npm run pstack:check && npm run lint && npm run build` and capture the concise pass summary.
- **Before** "Run **Opening a PR**." Check that no secrets, access tokens, or `.env` values were introduced into tracked files or quoted evidence.
