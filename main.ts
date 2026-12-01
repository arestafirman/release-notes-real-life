import { mkdirSync, writeFileSync } from "node:fs";

// Release Notes From Real Life — one brutally honest changelog line.
// Gate: /output/entry.txt must be UTF-8, 1-160 characters, not only
// whitespace. This entry is 114 characters / 116 bytes, no trailing newline.
const entry =
  "v3.2.0 — Parcel marked delivered at 14:03. Located at 14:47 behind the bins, in the rain. Signed for by: the rain.";

if ([...entry].length < 1 || [...entry].length > 160 || !entry.trim()) {
  throw new Error("entry fails the 1-160 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
