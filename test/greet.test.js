import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
test('greets with --who', () => {
  const out = execFileSync('node', ['bin/greet.js', '--who', 'Ada'], { encoding: 'utf8' });
  assert.equal(out.trim(), 'Hello, Ada!');
});
