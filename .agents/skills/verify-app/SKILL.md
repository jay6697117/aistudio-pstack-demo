---
name: verify-app
description: Verify aistudio-pstack-demo end-to-end by running unit tests, pstack config checks, TypeScript lint, Vite production build, and live HTTP route checks.
---

# Verify App (`aistudio-pstack-demo`)

Run the verification suite from the repository root before claiming a change is complete:

1. **Pure logic & OAuth unit tests**:
   ```bash
   npm test
   ```
2. **pstack configuration & playbook anchor integrity**:
   ```bash
   npm run pstack:check
   ```
3. **TypeScript static check & production build**:
   ```bash
   npm run lint && npm run build
   ```
4. **Live surface check**:
   Confirm `GET /api/auth/status` returns JSON (`200 OK`) and `GET /api/pstack/workspace` returns the synced repository files cleanly.
