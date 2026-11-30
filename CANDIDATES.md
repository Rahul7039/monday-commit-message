# Drafts — The Monday Morning Commit Message

Brief: one sentence, in git-commit-message voice, explaining why production
broke on Monday morning. Judged on: reads as a real commit message about a
Monday-morning production break; earns a real laugh (surprise, sharp
reversal, well-aimed exaggeration); stays plausible; reads in one glance;
feels new, not the oldest excuse in the book.

## Candidates

1. `fix: the weekly cron job nobody ever tested finally fired on Monday morning`
2. `fix: production broke because the only engineer who knew the deploy password called in sick on Monday`
3. `hotfix: the Friday 4:59pm deploy spent the whole weekend quietly corrupting the database`
4. `fix: the SSL certificate expired over the weekend and Monday morning was the first to notice`
5. `fix: the load balancer finally believed the health check we had been lying to it about since Friday`
6. `revert: the 'temporary' Friday hotfix that outlived the engineer who wrote it`
7. `fix: Monday's traffic showed up before the weekend's untested deploy had finished pretending to work`

## Pick: #1

Why it wins the set:

- Monday-intrinsic: the joke only works on a Monday. A weekly cron fires
  only on Monday morning, so it could never have been caught failing on any
  other day — the break and the weekday are the same punchline.
- Surprise with a reversal: the thing that broke production is the thing
  that had "worked" all week precisely because it had never run.
- Plausible: an untested weekly cron is a real production killer, the kind
  of excuse an engineer would actually type at 9am on a Monday.
- One glance: 75 characters, no wasted clauses.
- Fresh: it dodges the two oldest excuses in the book — the Friday deploy
  (#3, #6, #7) and the expired certificate (#4) — which is where most of
  the field will land.

Rejected: #2 explains why nobody could fix it, not why it broke. #3, #6
and #7 all retell the Friday-deploy cliché. #4 is a true story every team
has lived, which is exactly why it is not new. #5 is clever but the
"lying health check" needs a second read; the joke should land in one.
