# Testing / QA

## Test plan from acceptance criteria

For each AC, produce rows:

| AC | Test case | Level | Type | Expected |
|----|-----------|-------|------|----------|
| AC1 | valid login redirects to dashboard | e2e | happy | lands on /dashboard |
| AC1 | wrong password | integration | negative | 401 + error message, no session |

Levels: **unit** (one function), **integration** (several pieces, real DB/API boundary), **e2e** (through the UI or public API). Prefer the lowest level that actually proves the AC — e2e tests are slow and flaky, so keep them for the main user journeys.

Every AC needs at least one test. Flag any AC that can't be tested as written — that's a story problem, send it back.

## Acceptance tests

Turn Given/When/Then into runnable tests in the project's existing framework (look before choosing — e.g. pytest, Jest, Vitest, Playwright, Cypress, JUnit, Go `testing`, Rust `cargo test`, RSpec, xUnit, Flutter `flutter_test`, XCTest). The example below is Python; write the same shape in the project's language. Name the test after the AC so a failure reads like a broken requirement:

```python
def test_ac2_expired_coupon_is_rejected_with_message():
    # Given an expired coupon
    # When it is applied at checkout
    # Then the total is unchanged and "Coupon expired" is shown
```

If no framework exists, use the language's standard one and say so.

## Edge-case checklist

Run through these for any feature and list the ones that apply:
- Empty / null / missing fields; whitespace-only strings
- Boundaries: 0, 1, max, max+1, negative numbers, very long strings
- Wrong types, malformed input, unicode/emoji, injection-like input
- Permissions: logged out, wrong role, someone else's resource
- Concurrency: double-submit, two users editing the same thing
- Time: time zones, DST, leap years, expired tokens
- Network: slow, timeout, failed request, retry
- State: first use (nothing exists yet), very large data sets

## Regression check

After a change:
1. Find what changed (`git diff` against the base branch).
2. Find tests that cover those files/functions (grep for imports/calls, or use coverage if configured).
3. Run those first, then the full suite if it's reasonably fast.
   If tests already fail on unchanged code (missing assets, environment), don't stop there: run the same files on the old code and compare the **names** of failing tests. Your change is clean if the list is the same, minus anything you fixed.
4. Report: what ran, pass/fail counts, and any failure with its output. Never report "all passing" without having run them.

## Exploratory testing

When you can drive the real thing — a browser tool (Playwright, Claude in Chrome) for web, a device/emulator tool for mobile, or just the terminal for a CLI or API (run it with real input, `curl` the endpoint):
1. State a charter: "Explore <feature> to find problems with <risk>", time-boxed.
2. Walk the main flow, then try edge cases from the checklist.
3. Check the console and network tab for errors along the way.
4. Log each finding as a bug report (`bugs.md`) with screenshots/steps.
