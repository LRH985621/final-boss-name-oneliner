import { mkdirSync, writeFileSync } from "node:fs";

// The entry: an original name for a video game's final boss.
// Three words, nothing else. A god that is not finished yet: the scale is
// divine, the menace is that it is still becoming — and still hungry.
const ENTRY = "The Unfinished God";

// The competition's gate: a single line of 1-199 characters, and the judge
// only accepts a boss name of one to three words. Fail loudly rather than
// writing an entry the judge would reject.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
const WORDS = ENTRY.trim().split(/\s+/).length;
if (WORDS < 1 || WORDS > 3) {
  throw new Error(`entry must be 1-3 words, got ${WORDS}`);
}

// The platform runs the program as an unprivileged user and may mount the
// output directory elsewhere, so honour MAKEFUN_OUTPUT_DIR when it is set
// instead of assuming /output is writable (lesson 26: existsSync is not
// enough — a path can exist and still be unreadable/unwritable).
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
}

main();
