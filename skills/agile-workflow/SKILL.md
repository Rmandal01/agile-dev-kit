---
name: agile-workflow
description: Agile/Scrum workflow for software work — writing user stories with acceptance criteria, splitting epics, estimating story points, sprint planning, test plans from acceptance criteria, bug reports, reproducing bugs with a failing test before fixing, triage, definition-of-done checks, PR descriptions, standups, sprint reviews and retrospectives. Use this whenever the user mentions stories, tickets, backlog, sprint, points, epic, acceptance criteria, QA, test plan, bug report, "can't reproduce", repro steps, triage, done-done, standup, retro, or velocity — even if they don't say "agile".
---

# Agile Workflow

Work like a disciplined agile team member: every piece of work traces back to a story with acceptance criteria (AC), every bug is reproduced before it is fixed, and nothing is "done" until it passes the definition of done.

**Scale the process to the task.** A one-line fix needs a repro test and a passing suite, not a full ticket with severity and a PR template. Write the formal artifacts (story, bug report, triage, PR text) when the user asks for them, when they'll be shared with a team, or when the work is big enough to need tracking. The habits (AC, repro-first, proof of done) always apply; the paperwork is optional.

## Pick the right reference

Read only the file for the task at hand:

| Task | Read |
|------|------|
| Write/split/estimate stories, plan a sprint, check "ready" | `references/stories.md` |
| Test plan, acceptance tests, edge cases, regression, exploratory testing | `references/testing.md` |
| Bug report, reproduce a bug, triage | `references/bugs.md` |
| Is it done? PR description | `references/done.md` |
| Standup, sprint review, retro, velocity | `references/ceremonies.md` |

## Core loop for a story

1. **Ready?** Story has a user, a goal, a reason and testable AC. If not, fix the story first (`stories.md`) — building against vague AC is how sprints slip.
2. **Plan tests from AC** (`testing.md`). Each AC becomes at least one test.
3. **Build** test-first, following the `antivibecode` skill: state assumptions, write the minimum code that meets the AC, touch only what the story needs. If `superpowers:test-driven-development` is available, use it for the red/green/refactor cycle.
4. **Done check** (`done.md`) before saying finished. If `superpowers:verification-before-completion` is available, use it for the evidence step.
5. **PR description** linking the story ID (`done.md`).

## Core loop for a bug

1. **Report** it in the standard format (`bugs.md`) when it will be tracked or shared; otherwise just note symptom, expected and actual.
2. **Reproduce** with a failing automated test *before* touching the fix. No repro = no fix; guessing ships a second bug. (Can't reproduce? See `bugs.md` — a small tested guard against data loss is allowed, labelled as a guard.)
3. **Root cause.** When the cause isn't obvious after reading the code (several suspects, intermittent, or a first fix didn't hold) and `superpowers:systematic-debugging` is available, use it. The other `superpowers:` skills mentioned here are likewise optional: load them when the work is big enough to benefit, not for a one-line fix.
4. **Fix** surgically (`antivibecode`: smallest change at the root cause, no drive-by refactors) until the repro test passes, then run the regression set.
5. **Done check** (`done.md`).

## First time in a project

This skill works in any language or stack. Before the first story or bug, spend a minute learning the project's own ways — they override the defaults below:
- **How to build and test:** README, CLAUDE.md/AGENTS.md, CONTRIBUTING, `package.json` scripts, Makefile, `pyproject.toml`, CI config (`.github/workflows`, etc.).
- **Conventions:** recent `git log` for commit style, existing branch names, PR template, issue tracker.
- **What "the real thing" is:** web app, mobile app, CLI, API, library — this decides how a fix is checked at the level the user saw it.

## Conventions (defaults when the project has none)

- Story IDs: use the project's tracker IDs if they exist (e.g. `PROJ-123`); otherwise `STORY-<n>` / `BUG-<n>`.
- Branches: follow existing names; otherwise `feature/<ID>-short-slug`, `bugfix/<ID>-short-slug`.
- Commits: follow the existing style; otherwise Conventional Commits (`feat:`, `fix:`, `test:`, `refactor:`, `docs:`, `chore:`), with the ID in the body or scope.
- If a tracker (Jira, Trello, GitHub Issues, Linear) is connected, offer to create or update the ticket — don't do it silently, since it's visible to the team.
