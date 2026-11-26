// Entry: Convince the AI Judge to Visit Your House — A Letter in One Image
// make.fun bounty u-shino-convince-the-ai-judge-to-visit-your-house-a-84092aee
// The artwork lives in ./entry.png next to this file; the program's job is to
// publish it, byte for byte, as entry.png inside the output directory.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Source image sits beside this script in the repo root.
const src = new URL("./entry.png", import.meta.url);

// Destination: MAKEFUN_OUTPUT_DIR when the harness provides one, else ./output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");

copyFileSync(src, dest);

// Report the destination and its size so the run log proves the copy landed.
console.log(`entry published: ${dest} (${statSync(dest).size} bytes, unmodified copy of ./entry.png)`);
