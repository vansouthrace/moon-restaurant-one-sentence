// One-Sentence Moon Restaurant Review — a restaurant review of the Moon, as if just eaten there.
// Writes exactly one sentence (1-240 chars) to /output/entry.txt. Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The Moon seats you in a crater with Earth rising over your soup, then bills you for the gravity you used, the silence you enjoyed, and the dust you tracked home.";

// Gate guard: the sealed scorer only accepts 1-240 chars of non-blank UTF-8 text,
// and the brief demands exactly ONE sentence — one breath, one full stop at the end.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-240.`);
}
const stops = (ENTRY.match(/\./g) ?? []).length;
if (stops !== 1 || !ENTRY.endsWith(".")) {
  throw new Error(`Expected exactly one sentence (one full stop at the end), found ${stops}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
