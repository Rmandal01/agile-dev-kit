# Definition of Done & PR Description

## Definition of Done

Check each item and show evidence (command run + result, file path), not just a tick. If the project has its own DoD (CONTRIBUTING.md, PR template, CLAUDE.md), use that instead of or on top of this list.

- [ ] Every acceptance criterion met — list each AC with the test or manual check that proves it
- [ ] New/changed behavior has tests; bug fixes have the repro test
- [ ] Full test suite passes (paste the summary line)
- [ ] Linter / type-checker / build pass, if the project has them
- [ ] No debug code, commented-out blocks, stray TODOs, or secrets left in the diff
- [ ] Docs updated where behavior changed (README, API docs, changelog)
- [ ] Code reviewed (or review requested)
- [ ] Out-of-scope items noted as follow-up stories, not silently skipped

Result: **Done** or **Not done** with the list of what's missing. Never call it done with a failing or unrun item — say which and why.

## PR description template

```
## <ID>: <title>

### What
<1–3 lines: what changed from the user's point of view>

### Why
<link to story/bug; the problem being solved>

### How
<key implementation decisions, anything non-obvious>

### Acceptance criteria
- [x] AC1 — covered by `tests/test_x.py::test_ac1_...`
- [x] AC2 — verified manually: <steps>

### Testing
<commands run and results>

### Screenshots
<for UI changes>

### Follow-ups
<out-of-scope items / new stories>
```

Build it from the actual diff (`git diff <base>...HEAD`) and commit log, not from memory.
