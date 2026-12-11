#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import process from 'node:process';

const ROOT = resolve(process.cwd());
const VALID_MODELS = new Set(['opus', 'fable', 'sonnet', 'haiku', 'inherit-parent', 'auto']);
const VALID_EFFORTS = new Set(['low', 'medium', 'high', 'xhigh', 'max', 'session']);

const errors = [];

const claudePath = join(ROOT, 'CLAUDE.md');
if (!existsSync(claudePath) || !readFileSync(claudePath, 'utf8').includes('@.claude/pstack-models.md')) {
  errors.push('CLAUDE.md must include "@.claude/pstack-models.md".');
}

const modelsPath = join(ROOT, '.claude', 'pstack-models.md');
if (!existsSync(modelsPath)) {
  errors.push('Missing .claude/pstack-models.md');
} else {
  for (const line of readFileSync(modelsPath, 'utf8').split('\n')) {
    const m = /^([a-z][a-z0-9 ,-]+):\s*(.+)$/.exec(line.trim());
    if (!m) continue;
    const [, key, val] = m;
    if (key === 'default effort') {
      if (!VALID_EFFORTS.has(val.trim())) errors.push(`Invalid default effort: ${val}`);
      continue;
    }
    if (key === 'session hook') {
      if (val.trim() !== 'on' && val.trim() !== 'off') errors.push(`Invalid session hook: ${val}`);
      continue;
    }
    for (const part of val.split(',').map((s) => s.trim()).filter(Boolean)) {
      const [slug, effort] = part.split(/\s+@/);
      if (!VALID_MODELS.has(slug)) errors.push(`Unknown model "${slug}" in role "${key}"`);
      if (effort && (!VALID_EFFORTS.has(effort) || effort === 'session')) {
        errors.push(`Invalid effort "@${effort}" in role "${key}"`);
      }
    }
  }
}

const pbDir = join(ROOT, '.agents', 'playbooks');
if (existsSync(pbDir)) {
  for (const file of readdirSync(pbDir).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(join(pbDir, file), 'utf8');
    if (!/^---\n([\s\S]*?)\n---/.test(text)) {
      errors.push(`.agents/playbooks/${file}: missing frontmatter`);
    }
  }
}

if (errors.length > 0) {
  for (const err of errors) console.error('[pstack:check]', err);
  process.exit(1);
}
console.log('pstack check passed.');
