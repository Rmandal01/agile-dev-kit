# Bugs: Report, Reproduce, Triage

## Bug report format

```
### <ID>: <symptom in one line — what's wrong, where>
**Severity:** S1–S4   **Priority:** P1–P4
**Environment:** <version/commit, OS, browser, config>
**Steps to reproduce**
1. ...
2. ...
**Expected:** ...
**Actual:** ...  (include exact error text / stack trace)
**Frequency:** always / intermittent (x of y tries)
**Evidence:** logs, screenshots, failing test path
**Related:** story ID, recent commits/PRs
```

Write the title as the symptom, not the guessed cause ("Checkout total ignores discount" not "Fix discount bug").

## Reproduce first

The fix is not started until a failing test exists. Reason: a fix without a repro can't be proven to work, and the test stays behind to stop the bug coming back.

1. **Gather facts** — report, logs, stack trace, the commit/version it appeared in. Ask the user for missing steps rather than guessing; if no one can answer (unattended run), go with the reading closest to their words and list the question.
2. **Reproduce manually** if possible (run the app/CLI/endpoint with the reported input). Confirm you see the same actual result. If you can't run it yourself (no device, no browser tool, no credentials), an automated test that drives the real screen or entry point counts as the reproduction — say that's what you did, and list the manual steps a person should use to confirm.
3. **Shrink it** — remove steps and data until the smallest input still fails.
4. **Write the failing test** at the lowest level that shows the bug, named after the symptom (`test_discount_applied_to_checkout_total`). Run it and confirm it fails *for the reported reason*, not for an unrelated error. Writing the test before touching the fix gets you this red run for free. Only if you've already started editing, check the test against the old code this way: copy your changed file aside, restore the original (`git show HEAD:<path> > <path>`), run the test, then copy your version back. Don't use `git stash` for this: the stash is shared by every worktree of the repo, so a parallel session can pop yours or you theirs.
5. **Hand off** to root-cause analysis (use `superpowers:systematic-debugging` if available) and then the fix.
6. **After the fix**: repro test passes, regression set passes (`testing.md`).

**Can't reproduce?** Don't fix blind — but a guard is not a blind fix. If you found a likely cause and a small, tested change stops the harmful outcome (refuse to write instead of silently saving an empty list, a clear error that shows the file path), add it when the stakes are data loss or safety, and say it's a guard, not a confirmed fix. Leave behind a test for the guard; don't add tests that only restate behavior that already works. Report what was tried, the environment differences from the report, and what extra info is needed (exact input, logs, version). For intermittent bugs, look for timing, ordering, shared state, caching or environment causes, and try running the scenario in a loop.

If `git bisect` is practical (known good and bad commits, a scriptable test), use it to find the commit that introduced the bug.

## Triage

**Severity** (how bad the impact is):
- **S1 Critical** — data loss, security hole, system down, no workaround
- **S2 Major** — main feature broken, workaround is painful
- **S3 Minor** — feature partly broken, easy workaround
- **S4 Trivial** — cosmetic, typo

**Priority** (how soon to fix) weighs severity × how many users are hit × business deadlines. Usually: S1 → fix now / hotfix; S2 → this sprint; S3 → backlog, ordered by reach; S4 → when touching that code.

Output: severity, priority, one-line reason, and a recommendation: hotfix / current sprint / backlog / won't fix (with why). Flag likely duplicates if similar bugs are known.
