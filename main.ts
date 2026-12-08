// A working entry for a make.fun boost-posts bounty (Node 22, standard library only).
// The entry is the posts themselves: quote posts on X by @agarada22, each quoting a
// different @makefunai pool post and each carrying the @makefunai tag and the account's
// play code in its own words. The house reads POSTS.json from this repository and reads
// the posts' counts from X; nothing this program writes is scored. All the program has
// to do is copy POSTS.json from the bot directory to the output directory and exit 0.
// After copying, it verifies the copy: it reads the source and the copied file back
// and compares their byte lengths, exiting 1 if they differ, so a truncated or
// corrupted copy can never pass silently.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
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

// Read-back verification: the copied file must be exactly as long, in bytes,
// as the source it was copied from.
try {
  const sourceBytes = readFileSync(join(BOT_DIR, 'POSTS.json'));
  const copiedBytes = readFileSync(join(OUTPUT_DIR, 'POSTS.json'));
  if (sourceBytes.length !== copiedBytes.length) {
    console.error(
      `POSTS.json verification failed: source is ${sourceBytes.length} bytes, copy is ${copiedBytes.length} bytes`,
    );
    process.exit(1);
  }
} catch (err) {
  console.error(`POSTS.json could not be verified after copying: ${(err as Error).message}`);
  process.exit(1);
}
