import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Morning Commit Message — one sentence, in git-commit-message
// voice, explaining why production broke on Monday morning. Drafted from
// seven candidates (see CANDIDATES.md); this one won on its construction:
//
//   Setup:  the "fix:" prefix and the deadpan blame — a weekly cron job
//           that "nobody ever tested". The reader braces for the usual
//           confession that someone shipped untested code on Friday.
//   Payoff: "finally fired on Monday morning". A weekly job's first-ever
//           run can only ever land on a Monday morning, so the bug was
//           structurally impossible to catch any earlier — it is not
//           that nobody tested it, it is that nobody *could* have seen
//           it fail before the morning it broke production.
//
// The joke is intrinsically Monday: move it to any other weekday and
// the alibi collapses.
const COMMIT_MESSAGE =
  "fix: the weekly cron job nobody ever tested finally fired on Monday morning";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, COMMIT_MESSAGE, "utf8");
