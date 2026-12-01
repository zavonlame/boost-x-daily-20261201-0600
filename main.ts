// Boost X entry: "Boost make.fun's newest posts on X" (boost-x-daily-20261201-0600).
//
// The entry itself is four posts on X from @ZavonLame, each one quoting a
// different @makefunai post from the pool (floor post 2127044154693984262),
// each carrying @makefunai + make.fun + the play code makefun-sailboat-limerick-dial:
//   1. https://x.com/ZavonLame/status/2127738847220191260  (quotes Anul Suika)
//   2. https://x.com/ZavonLame/status/2127739021292134643  (quotes Anul, continued)
//   3. https://x.com/ZavonLame/status/2127739276238708775  (quotes Minecraft winners)
//   4. https://x.com/ZavonLame/status/2127739430744289311  (quotes Matt PokeRift)
//
// This program is only the delivery step the grader runs: it reads POSTS.json
// from this repository, checks the list is well formed, and hands the same
// list over in the output directory. Nothing it writes is scored — the house
// reads POSTS.json from the repository and the posts' counts from X itself.
//
// Runs under Node 22 with the standard library only. No network, no wall
// clock, no files outside this repository, and the same bytes out every run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Everything is resolved from this file's own location, never from the
// working directory, so the grader can run it from anywhere.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? repoRoot;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One post address: an x.com or twitter.com status link, digits only.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

const raw = (() => {
  try {
    return readFileSync(join(botDir, 'POSTS.json'), 'utf8');
  } catch (err) {
    fail(`could not read POSTS.json from ${botDir}: ${(err as Error).message}`);
  }
})();

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('POSTS.json must hold a "posts" list of 1 to 4 addresses');
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not a post address: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  fail('POSTS.json names the same post twice');
}

mkdirSync(outputDir, { recursive: true });
// Hand over the list exactly as it stands in the repository, byte for byte:
// the house reads POSTS.json from the repo, and the copy here must match it.
writeFileSync(join(outputDir, 'POSTS.json'), raw, 'utf8');
