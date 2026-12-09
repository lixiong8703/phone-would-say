// The Funniest Thing Your Phone Would Say — make.fun entry
// Writes the phone's one line, verbatim, to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You whisper \"where's my phone?\" while holding me, flashlight on. I've stopped correcting you out of respect.";

// Gate: UTF-8 text, 1-200 characters, not only whitespace, single line.
// Count characters (code points), not UTF-16 code units, so the check
// matches the scorer's character count even for non-ASCII text.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
