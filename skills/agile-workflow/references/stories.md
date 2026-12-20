# Stories, Estimation, Planning

## User story format

```
### <ID>: <short title>
**As a** <specific user role>
**I want** <capability>
**So that** <benefit / why it matters>

**Acceptance criteria**
1. Given <context>, when <action>, then <observable result>
2. ...

**Out of scope:** <what this story deliberately does not do>
**Notes / dependencies:** <APIs, designs, other stories>
**Estimate:** <points> — <one-line reason>
```

AC must be observable from outside the code (UI, API response, DB state, log). "Code is clean" is not an AC. Cover the unhappy path too: invalid input, no permission, empty state.

## INVEST check

Before accepting a story, check it is:
- **Independent** — can ship without another unfinished story
- **Negotiable** — describes the need, not the implementation
- **Valuable** — a user or stakeholder would notice
- **Estimable** — the team knows enough to size it
- **Small** — fits in one sprint (ideally ≤ 3 days)
- **Testable** — every AC can be checked pass/fail

Report any failing letter and propose a fix.

## Splitting an epic

Split by **vertical slices** (each slice works end-to-end), never by layer ("backend story", "frontend story"). Useful split patterns:
- Workflow steps (create → edit → delete)
- Happy path first, then error/edge cases
- Simple rule first, complex rules later
- One data type / platform / role at a time
- Read-only before write
- Manual first, automate later

Output: an ordered list of stories, each in the format above, with the first one being the thinnest useful slice.

## Estimation (story points, Fibonacci 1, 2, 3, 5, 8, 13)

Size on three things, and show them:
- **Complexity** — how hard the logic is
- **Uncertainty** — unknown APIs, unclear requirements, new tech
- **Effort** — how many files/systems touched (look at the codebase if available)

Rough guide: 1 = trivial change, 3 = a normal day-ish story, 8 = several days with unknowns, 13 = too big — split it. If uncertainty dominates, recommend a **spike** (time-boxed research ending in a written finding) instead of a number.

## Definition of Ready

A story can enter a sprint when: format complete, AC testable, INVEST passes, dependencies resolved or scheduled, estimated, designs attached if UI.

## Sprint planning

Inputs: prioritized backlog, team velocity (average points completed over last 3 sprints; if unknown, ask or assume conservatively), sprint length, known absences.

1. State the sprint goal in one sentence.
2. Pull stories in priority order until ~80% of velocity (leave buffer for bugs and surprises).
3. Respect dependencies — a story can't come before what it depends on.
4. Output a table: ID, title, points, owner (if known), dependency. Then total points vs capacity and risks.
