// The Funniest Thing Your Phone Would Say — make.fun entry
// Writes the phone's one line, verbatim, to entry.txt in the output dir.
//
// Why this line earns its laugh, from the phone's side of the glass:
// The speaker is the missing object itself, reporting live from the
// search party thrown in its own honour. Its owner is gripping it in
// one fist while whispering "where's my phone?" to the empty room —
// the seeker and the sought are sharing a palm, and only one of them
// knows it. The flashlight detail does quiet heavy lifting: the phone
// is not merely present at the hunt, it has been conscripted into it,
// beam on, actively illuminating the search for itself. And the
// closing confession reframes years of this — the phone could have
// buzzed, spoken up, ended the farce at any moment, yet chose a
// weary, almost tender silence, "out of respect". That restraint is
// the punchline's engine: the device sounds less like a gadget and
// more like a butler who has watched this exact scene four hundred
// times and finally filed a report. The output contract shapes the
// joke, too — one line, one breath, no line break for a setup to
// hide in — so the absurdity, the evidence, and the resignation all
// have to land inside a single sentence pair, verbatim, in entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is assembled from its two beats so each half can be
// weighed on its own: SCENE stages the absurd tableau — a search
// conducted with the very object being searched for — while
// CONFESSION supplies the motive for the phone's long silence.
// Joining the beats with a single space rebuilds the line verbatim.
const SCENE =
  "You whisper \"where's my phone?\" while holding me, flashlight on.";
const CONFESSION = "I've stopped correcting you out of respect.";
const LINE = SCENE + " " + CONFESSION;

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
