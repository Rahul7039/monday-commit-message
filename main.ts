import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Morning Commit Message — one sentence, in git-commit-message
// voice, explaining why production broke on Monday morning. Drafted from
// seven candidates (see CANDIDATES.md); this one won because its joke is
// intrinsically Monday: a weekly job only ever fires on Monday morning, so
// it could never have been caught failing before Monday morning.
const LINE =
  "fix: the weekly cron job nobody ever tested finally fired on Monday morning";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
