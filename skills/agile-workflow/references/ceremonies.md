# Ceremonies: Standup, Review, Retro, Velocity

Base these on real data — git log, PRs, tracker tickets, test runs — not guesses. If a data source isn't available, say so and ask.

Useful commands:
- `git log --since="1 day ago" --author="<name>" --oneline` (yesterday's work)
- `git log --since="<sprint start>" --oneline --no-merges` (sprint's work)
- `gh pr list --state merged --search "merged:>=<date>"` (if GitHub CLI is available)

## Standup

Per person (or just the user), three short lines each:
```
**Yesterday:** <finished items with IDs>
**Today:** <planned items with IDs>
**Blockers:** <what's stuck and who/what can unblock it — or "none">
```
Keep it under ~60 seconds of reading. Flag blockers at the top if any exist.

## Sprint review

```
## Sprint <n> review — <dates>
**Goal:** <sprint goal> — met / partly met / not met
**Completed:** <table: ID, title, points, demo note>
**Not completed:** <ID, why, goes back to backlog / next sprint>
**Demo script:** <ordered steps to show each completed story working>
**Stakeholder questions to ask:** <2–3>
```

## Retrospective

Format: **Went well / Didn't go well / Action items.**
- Pull evidence from the sprint: stories carried over, bugs found late, failed builds, long-open PRs, scope added mid-sprint.
- Action items must be specific and owned: "Add a smoke test to CI for checkout — owner: <name> — by next sprint", not "test more".
- Keep it to 3 action items max; a retro with ten actions changes nothing.
- Check last retro's action items first, if available: done or not?

## Velocity & burndown

- **Velocity** = points of stories that met DoD in the sprint (partly done = 0).
- Report the last 3–5 sprints and the average; average is what to plan with.
- **Burndown**: remaining points per day of the sprint vs the ideal straight line. If a chart is wanted, plot it (matplotlib or the dataviz skill if present); otherwise a small table of day → remaining points.
- Call out patterns: consistent over-commitment, scope creep (total going up mid-sprint), flat line then cliff (work not split small enough).
