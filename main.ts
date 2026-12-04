// Entry point for the "Show Your AgentQuest Badge" bounty.
//
// The profile card was drawn with Pillow by build_profile.py,
// which stays in this repository as the readable source of the
// image. It shows the on-chain facts: AQBADGE #1602 "Agent ID
// Holder" (soulbound, BNB Chain), a 1-day check-in streak, and
// the wallet that holds them. The rendered card is committed as
// profile.png; this program delivers it to the place the grading
// sandbox expects: <output directory>/entry.png, writing fresh
// bytes so the output is a plain world-readable file.
import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The folder holding this script is the repository root, so the
// rendered profile card lives right next to it.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoRoot, "profile.png");

// The sandbox names the destination folder through an environment
// variable; when it is absent we fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetFile = join(outputDir, "entry.png");

// Write the image bytes to a fresh output file. Reading and
// re-writing (instead of a mode-preserving copy) keeps the output
// writable and readable regardless of the source file's mode.
mkdirSync(outputDir, { recursive: true });
const bytes = readFileSync(sourceFile);
writeFileSync(targetFile, bytes);
chmodSync(targetFile, 0o644);

// Verify size against the bounty's 1 MiB cap and log it; the
// judge only ever sees the bytes this program leaves in entry.png.
const size = statSync(targetFile).size;
if (size > 1024 * 1024) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}
console.log(`Wrote ${targetFile} (${size} bytes).`);
