// Boost-X 1211 entry program.
//
// The entry is four quote posts on X, listed in POSTS.json next to this
// file. This program does one small job: it carries that list, byte for
// byte, into the grader's output directory and then stops.
//
// It reads nothing from the network and nothing from outside its own
// folder. It writes only inside the output directory: the default is
// /output, or $MAKEFUN_OUTPUT_DIR when that is set.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const listed = readFileSync(join(here, "POSTS.json"));

// The list must name one to four of our own posts, each an X status
// address. Anything else is a broken entry, so stop loudly instead of
// handing the grader a file that cannot pass.
const parsed = JSON.parse(listed.toString("utf8"));
if (!parsed || !Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold an object with a posts array");
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error(`expected 1 to 4 posts, found ${parsed.posts.length}`);
}
for (const address of parsed.posts) {
  if (typeof address !== "string" || !/\/status\/\d+/.test(address)) {
    throw new Error(`not an X status address: ${String(address)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), listed);

console.log(
  `wrote ${parsed.posts.length} post addresses (${listed.length} bytes) to ${outDir}`,
);
