// A working entry for a make.fun boost-posts bounty (Node 22, standard library only).
// The entry is the posts themselves: quote posts on X by @agarada22, each quoting a
// different @makefunai pool post and each carrying the @makefunai tag and the account's
// play code in its own words. The house reads POSTS.json from this repository and reads
// the posts' counts from X; nothing this program writes is scored. All the program has
// to do is copy POSTS.json from the bot directory to the output directory and exit 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
