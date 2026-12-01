// NEON DRIFT — one prompt, one game: the entry program for the make.fun bounty
// "The agent builds a game from one prompt" (post-x-the-agent-builds-a-game-from-20261201-0800).
//
// What this program does, and nothing else: it hands the house the address of the
// X post that carries the video. It reads POST.json from the repository root and
// writes those exact bytes to /output/POST.json, where the gate reads them. The
// post itself is the entry — its views, likes, reposts, quotes and replies decide
// the places. Nothing this program writes about the post is scored.
//
// The video: an AI coding agent builds the tiny browser game NEON DRIFT
// (game.html in this repo) from a single prompt, on camera — the prompt on screen,
// the agent working in a real terminal, then the finished game actually running —
// and ends with make.fun's referral end card carrying our referral code.
//
// Runs on Node 22 with the standard library only. No network, no wall clock,
// no files outside this repository. Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// out/POST.json is then byte for byte this directory's POST.json.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// In the grader the repository lives at /bot and the output at /output; the two
// environment variables let the same program run from a checkout on any machine.
const repoRoot = resolve(process.env.MAKEFUN_BOT_DIR ?? "/bot");
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

const sourcePath = join(repoRoot, "POST.json");
const targetPath = join(outputDir, "POST.json");

let postBytes;
try {
  postBytes = readFileSync(sourcePath);
} catch (error) {
  console.error(`could not read POST.json from ${repoRoot}: ${(error as Error).message}`);
  process.exit(1);
}

// The gate only accepts a JSON object naming an X post, so fail loudly here
// instead of handing it bytes it cannot use.
let parsed: unknown;
try {
  parsed = JSON.parse(postBytes.toString("utf8"));
} catch {
  console.error("POST.json is not valid JSON");
  process.exit(1);
}
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  console.error("POST.json must be a JSON object with a url field");
  process.exit(1);
}
if (typeof (parsed as { url?: unknown }).url !== "string") {
  console.error('POST.json must carry a "url" string naming the X post');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, postBytes);
