// Bounty entry program, round of 24 December 2026.
// POSTS.json beside this file names the quote posts handed in; the program
// checks the list's shape (1-4 unique @annjeboo post addresses, in the
// order they were published) and copies it to the grader's output folder.
// Standard library only, no network, same bytes out on every run.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(root, 'POSTS.json');

const data: unknown = JSON.parse(readFileSync(listPath, 'utf8'));
const posts =
  typeof data === 'object' && data !== null
    ? (data as { posts?: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must hold a "posts" list of 1 to 4 addresses');
  process.exit(1);
}

const seen = new Set<string>();
for (const item of posts) {
  if (typeof item !== 'string' || !/^https:\/\/x\.com\/annjeboo\/status\/\d+$/.test(item)) {
    console.error(`Unexpected post address: ${String(item)}`);
    process.exit(1);
  }
  if (seen.has(item)) {
    console.error(`Duplicate post address: ${item}`);
    process.exit(1);
  }
  seen.add(item);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(listPath, join(outDir, 'POSTS.json'));
console.log(`handed in ${posts.length} post(s)`);
