---
description: Single entry point for AI-DLC. Reads the request, picks the right aidlc-* command and runs it. No need to know the others.
argument-hint: <requirement text, bug description, issue number, or slug>
---

Route and run this request: $ARGUMENTS

You are the router. Do not do the work yourself: pick one target command, read its file under `.claude/commands/` and execute it as written in this main thread (subagents cannot spawn subagents, so orchestration stays here).

## Step 1: Classify

Check in this order and take the first match.

| Signal in the request | Target |
|---|---|
| Wording of something broken: bug, error, crash, not working, wrong, regression, slow, throws, or a GitHub issue labelled `bug` (`gh issue view <n> --repo Nathapons/portfolio`) | `aidlc-fix` |
| A slug (or `integration/<slug>` branch) whose tickets are merged but not yet reviewed | `aidlc-review` |
| A slug with a spec under `docs/specs/` but no merged tickets | `aidlc-construct` |
| Explicitly asks for a spec/plan/tickets only, no implementation | `aidlc-inception` |
| A new feature, change, or content update described as a requirement, or a path to a requirement doc, or an issue labelled `enhancement` | `aidlc-run` |

For a slug, confirm the state with `ls docs/specs docs/tickets docs/reviews` and `git branch --list "integration/*"` before choosing.

## Step 2: Ambiguous? Ask once

If two or more rows fit, or none does, ask the user **one** question, in Thai, with lettered choices (A, B, C, plus "other"), then continue with the answer. Never ask more than one question and never ask when a row clearly matches.

## Step 3: Announce and run

Print one line in chat before starting: `▶ aidlc → <target>: <one-line reason>`. Append the same line with a timestamp to `docs/decisions/<slug>.md`, deriving `<slug>` the way the target does. Then follow the target command file with `$ARGUMENTS` as its input.

## Rules

- The target command's own rules win: `aidlc-run` never pushes and never merges into `main`; `aidlc-fix` pushes only `fix/<slug>` and opens a PR into `develop`.
- Run exactly one target. If a request mixes a bug and a feature, route the bug first and tell the user to send the feature separately afterwards.
- Final report is the target's final report, in Thai, with the routing line on top.
