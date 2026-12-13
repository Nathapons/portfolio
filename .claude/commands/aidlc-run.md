---
description: AI-DLC end to end, fully autonomous. Requirement in, reviewed integration branch out, no human in the loop.
argument-hint: <requirement text, or path to a requirement doc>
---

Run the whole AI-DLC pipeline for: $ARGUMENTS

## Step 0: Assemble the team (before any phase)

Spawn the teammates first, so the human can watch who is working. In one message, spawn each of these with the Agent tool in the background and a `name`, task: "Read your own agent file, then reply `ready` plus one line on your role. Do nothing else.":

`exploration-agent`, `implementer-agent`, `merger-agent`, `reviewer-standards-agent`, `reviewer-spec-agent`, `fix-implementer-agent`.

Then print the roster as a table (name, role, status) in chat. Reuse these named teammates via SendMessage where a phase says "spawn"; spawn extra named copies (`implementer-<ticket-id>`) only when the 3-parallel cap needs them.

## Progress visibility

Every time a teammate starts or finishes, print one line in chat (`▶ <name> started: <task>` / `✔ <name> done: <result>` / `✖ <name> failed: <reason>`) and append the same line with a timestamp to `docs/progress/<slug>.md`.

## Phases

Each defined in its own command so they can also be run alone:

1. **Inception** → follow `.claude/commands/aidlc-inception.md` with the requirement above. Derive a short kebab-case `<slug>` from it and reuse that slug everywhere.
2. **Construction** → follow `.claude/commands/aidlc-construct.md` with `<slug>`.
3. **Review** → follow `.claude/commands/aidlc-review.md` with `<slug>`.

Read each command file and execute it as written, in order, in this main thread (you are the `orchestrator-agent`; subagents cannot spawn subagents, so orchestration stays here).

## Rules across phases

- Human is out of the loop: no questions, no approval gates. Every decision goes in `docs/decisions/<slug>.md`.
- Between phases, check the gate and do not continue past a failed one:
  - Inception → Construction: spec and at least one ticket exist.
  - Construction → Review: at least one ticket merged and `integration/<slug>` builds. If nothing merged, stop and report.
- Never `git push` and never merge into `main`. The pipeline ends at a reviewed `integration/<slug>` branch.
- Keep your own context lean: read reports and file pointers, not diffs or raw code.

## Final report

Short and honest: slug, spec path, tickets merged vs blocked, review findings fixed vs still open, build/test state, integration branch name, and links to `docs/decisions/<slug>.md`, `docs/blocked/` and `docs/reviews/`. State plainly anything that failed or was skipped.
