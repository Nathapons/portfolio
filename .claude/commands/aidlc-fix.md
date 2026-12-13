---
description: Bug fix end to end. Triage, diagnose, then fix and open a PR to develop, or log what was tried if the root cause is not found.
argument-hint: <GitHub issue number, or a description of the bug>
---

Fix this bug: $ARGUMENTS

Issues live on `Nathapons/portfolio` (see `docs/agents/issue-tracker.md`). Derive a short kebab-case `<slug>` from the bug and reuse it for the branch, the log and the PR.

## Step 1: Triage (skill `triage`)

Invoke the `triage` skill and follow its "Triage a specific issue" steps 1 and 3 (gather context, verify the claim) without waiting for maintainer direction.

- Input is an issue number: read it with `gh issue view <n> --repo Nathapons/portfolio`.
- Input is free text: there is no issue yet. Verify the claim from the description; create an issue with `gh issue create` only when the bug is confirmed.

Outcome:
- **Not a bug / already fixed / cannot reproduce from the report**: apply the matching state role (`wontfix` or `needs-info`) with the triage disclaimer comment, write the log (Step 4) and stop.
- **Confirmed bug**: apply `bug` + `ready-for-agent` (labels per `docs/agents/triage-labels.md`) and continue.

## Step 2: Diagnose (skill `diagnosing-bugs`)

Invoke the `diagnosing-bugs` skill and run its phases in order. Human is out of the loop: show the ranked hypotheses in chat but do not wait for a reply. Tag every debug log `[DEBUG-<4 hex>]`.

Decide the outcome:
- **Root cause found**: a red-capable loop exists, a hypothesis was confirmed by a probe, and the fix turns the loop green. Go to Step 3.
- **Not found**: no tight loop could be built, or every hypothesis was falsified, or the evidence does not single out a cause. Go to Step 4. Do not ship a guess as a fix.

## Step 3: Fix and publish

1. Create branch `fix/<slug>` from `develop`. Never work on `develop` or `main` directly.
2. Add the regression test before the fix (if the diagnosis found no correct seam, say so in the PR instead). Put the issue number or slug in the test name.
3. Apply the smallest fix. Follow `.claude/rules/clean-code.md`: no unrelated refactors, no commented-out code.
4. Remove all `[DEBUG-...]` instrumentation (`grep` the prefix) and any throwaway files.
5. Gate: `npm test`, `npm run lint` and `npm run build` must all pass. If any fails and you cannot fix it within the same change, treat the run as "not found": stop, go to Step 4, do not push.
6. Commit with the confirmed hypothesis in the message body. End the message with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
7. `git push -u origin fix/<slug>`, then `gh pr create --base develop --repo Nathapons/portfolio`. The body states symptom, root cause (the confirmed hypothesis), the regression test, and `Closes #<n>`; it ends with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
8. Comment on the issue with the PR link, starting with the triage disclaimer.

Never merge the PR, never push to `develop` or `main`, never force-push.

## Step 4: Log when not fixed

Write `docs/bugs/<slug>.md` (create the folder if missing):

```markdown
# <slug>: <one-line symptom>

- Date: <YYYY-MM-DD>
- Issue: #<n> or none
- Status: root-cause-not-found | needs-info | wontfix

## Symptom
## Feedback loop
Command tried and its redacted output, or why no loop could be built.
## Hypotheses
| # | Hypothesis | Prediction | Probe | Result |
## What was ruled out
## Next steps
What is needed to continue (access, artifact, reporter reply).
```

Redact every secret as `<REDACTED>`. Remove debug instrumentation first and revert any source change; the commit must contain only the log. Commit it locally on the current branch (`docs: log unresolved bug <slug>`, with the co-author trailer). Do not push.

If an issue exists, comment a short summary (disclaimer first, link the log path) and set `needs-info` or leave `needs-triage`.

## Final report

Short and honest, in Thai: slug, outcome (fixed / not found), root cause or what was ruled out, test/lint/build state, and the PR URL or the log path. State plainly anything that failed or was skipped.
