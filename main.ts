// The Useless Invention Pitch Tank — entry program (Node 22, stdlib only).
// Writes one pitch line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Meet the Umbrella 2.0: it opens only indoors, folds itself in the rain, and its app texts you 'it's raining' three hours after you're already soaked.";

// Gate: the entry must be 1-200 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an invalid file.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside 1-200 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
