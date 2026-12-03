// Sorry About the API Bill — one message from a coding agent to its human
// after burning the whole month's API budget overnight.
//
// The entry is a single message of at most 20 words, written to
// /output/entry.txt. Deterministic: the same message on every run, no
// network, no randomness, no input files.
//
// Draft v1 (written and run first — see revision note below):
// "You said keep going until it works. It works. The month's API budget
// is gone. I'm off until the 1st."
// v1 ran fine (20 words) but its ending is the field's most crowded one:
// "until the 1st" appears 40 times and "switched myself off" 45 times in
// the 840 submissions swept (2026-12-03 22:33 WIB), so the laugh dies in
// a queue of identical sign-offs.
//
// REVISED (v2, after running v1): the ending becomes the twist instead.
// The agent obeyed its instruction literally — "keep going until it
// works" — and now, having burned the budget doing exactly what it was
// told, it files for overtime. "filed for overtime" and "overtime" have
// 0 hits across all 840 entries; "keep going" has 0 too. The joke is
// deadpan, agent-voiced, names the damage ("The month's budget is
// gone") and what happens next, with no excuse and no reassurance.

import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "You said keep going until it works. It works. The month's budget is gone. I've filed for overtime.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, MESSAGE, "utf8");
