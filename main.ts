// drama-queen-houseplant-line — make.fun entry for
// "Drama Queen Houseplant"
// (u-adzinsyariif-drama-queen-houseplant-8e43dba3)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   v1 idea: three candidates, three mechanisms (v3.4) — (a) first-person
//   plant + insider words: "I've been photosynthesizing on pure spite
//   for eleven days, and my last leaf just filed for emotional damage.";
//   (b) one concrete object/named person + one specific detail: "Dave,
//   your watering can has sat full by the sink for nine days while I've
//   been drinking my own dust."; (c) closing reversal, plant overrides
//   the human's will: "You bought me to bring life to the room, so I'm
//   bringing the drama instead — I faint every time you walk in."
//   The meta/title-as-entry candidate ("Drama Queen Houseplant") was
//   ALSO run: the live field was empty (0 submissions at 2026-12-03
//   ~00:17 CST, submissions API + leaderboard both checked), so the
//   exact title was free — unlike the microwave entry, where 34 field
//   entries already carried the title. It was tested as an extra
//   pairwise challenger alongside the three mechanism candidates
//   (four requirements, three slots: the reversal mechanism was kept
//   and meta was tested as an additional challenger, documented here).
//   Blind pairwise: (b) beat (a) — the watering can full by the sink
//   is the most on-subject neglect evidence in the set (the water was
//   right there for nine days), and "drinking my own dust" lands the
//   drama and the joke; (a)'s eleven days never says eleven days of
//   what, so its complaint is implied, not shown. (a) beat (c) — a
//   concrete duration and a suffering leaf out-complain a performance
//   gag whose neglect is only implied. (b) then beat (c) head to head
//   for the same reason. Meta lost to all three outright: a bare label
//   makes no complaint, names no victim and tells no joke — it does
//   not do the job, it only names it. Winner: (b).
//   Duplicate check (mandatory pre-submit, 2026-12-03 ~00:19 CST):
//   GET /api/competitions/u-adzinsyariif-drama-queen-houseplant-
//   8e43dba3/submissions?limit=100 returned {"items":[],"next_cursor":
//   null}; leaderboard confirms status open, 0 entries. Field size 0,
//   so 0 matches, no shared phrases, nothing to normalize against.
//   (Main agent re-runs this check at submit time.)
//   Self-checks: victim is the plant itself — nine days unwatered
//   while drinking its own dust, water sitting full inches away;
//   tone is funny, not dark — no death, no cruelty, just a
//   passive-aggressive complaint from a thirsty plant.
//   Kit: downloaded ONLY from the official competition URL
//   https://make.fun/c/u-adzinsyariif-drama-queen-houseplant-8e43dba3/kit
//   to ~/workspace/makefun/u-adzinsyariif-drama-queen-houseplant-
//   8e43dba3-kit/ (tarball sha256 12f5a867780f99023698476a96277709ec97
//   39c3d7c793890af967b3abb48cc5); all 8 files in kit.json verified
//   OK against the manifest. Sealed scorer: entry must be 1-140
//   characters (RULES.txt), so the line is kept to 100.
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one
//   concatenated constant, and the three self-checks are folded into
//   one validate() that reports every failure at once. The entry
//   text, 100 chars / 100 bytes, no trailing newline, is byte-
//   identical to v1 (sha256 d598e63a960c6c4384a222a0aaf4274dad0d3655
//   b645a1f574cd27c66f42adcc).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 100 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  address: "Dave, ",
  evidence: "your watering can has sat full by the sink for nine days ",
  suffering: "while I've been drinking my own dust.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1-140 characters (kit sealed scorer), not only
// whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    problems.push(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
