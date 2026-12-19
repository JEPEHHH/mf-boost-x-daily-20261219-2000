// Boost make.fun's newest posts on X — entrypoint (Node 22, standard library only).
// Copies POSTS.json from this repository to /output/POSTS.json and exits 0.
// That is all this program has to do: nothing it writes is scored; the house reads
// POSTS.json from the submitted repository and the posts' counts from X.
//
// Outside the grader's container MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output (the grader mounts nothing there; fall back to /input and /output).
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

let source: string;
let target: string;

if (BOT_DIR !== undefined) {
  source = join(BOT_DIR, 'POSTS.json');
  target = join(OUTPUT_DIR, 'POSTS.json');
} else {
  source = join('/input', 'POSTS.json');
  target = join('/output', 'POSTS.json');
}

try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${source}: ${(err as Error).message}`);
  process.exit(1);
}
