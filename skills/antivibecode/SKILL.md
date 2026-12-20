---
name: antivibecode
description: Coding discipline that stops "vibe coding" — guessing, bloated code, unrelated edits and unproven "it works". Use whenever writing, changing, fixing, reviewing or refactoring code, even small changes, and especially when the request is vague, the codebase is unfamiliar, or the user just says "make it work".
---

# Antivibecode

Vibe coding is generating code until it looks right. This skill replaces that with four habits. They trade a little speed for code that is correct, small and easy to review; on a truly trivial change, apply them lightly.

## 1. Understand before typing

Most bad code comes from building the wrong thing confidently.

- Read the code the change touches and trace how it is actually used before editing.
- Say your assumptions out loud ("I'm assuming this runs server-side only").
- If the request can mean two things, list both and ask — don't choose quietly. If no one can answer right now (you're running unattended), go with the reading closest to the user's own words, say that you did, and list the other reading as an open question.
- If something doesn't add up, stop and name the confusion instead of coding around it.
- If there's a simpler way than what was asked, suggest it.
- Point out contradictions between the request, the code, the docs and existing tests (e.g. a test that locks in the very behavior being reported as a bug).
- Push back when the user or a reviewer is wrong. Agreeing to keep things pleasant just moves the bug to later; say what you think and why, then go with their decision.

## 2. Write the least code that works

Every extra line is something to read, test and maintain.

- Build only what was asked. No bonus features, options or settings "for later".
- No abstraction (interface, factory, base class, config) until there's a second real use. If the user asks for one by name, build it — small, with only what's needed today — and mention the simpler option in one line.
- Handle errors that can really happen; skip guards for impossible states.
- Reuse what the codebase already has before writing a new helper.
- Write the plain, obviously-correct version first. Make it faster or cleverer only if there's a real need, and only with tests proving it still gives the same answers.
- If the result feels long, rewrite it shorter. Ask: would an experienced reviewer call this overbuilt?
- "Least code" never means doing less than was asked. If the smallest fix removes a feature or behaves differently from what the user described (for example, deleting a message instead of making it accurate), that's a product decision, not a coding one. Show the options with their size and trade-offs and let the user choose. If you can't ask, build what they described and mention the smaller option.

## 3. Change only what the task needs

Unrelated edits hide the real change and break things nobody asked you to touch.

- Don't reformat, rename, re-comment or refactor code outside the task.
- Follow the file's existing style, even if you'd write it differently — naming, comment style, line width and wrapping included.
- Spotted dead code or a bug elsewhere? Mention it; don't fix it in this change — **unless it makes your own change harmful** (e.g. you add "email all overdue invoices" and the existing overdue check is off by a day, so your feature emails customers who aren't late yet). Ask: does this bug turn *my* change into something that loses data, charges wrongly, or tells people false things? If not, just mention it. Then fix it with the smallest change and its own test, and put it at the top of your report. Shipping a feature you know destroys data is worse than a slightly wider diff.
- Tests that lock in the old (wrong) behavior are part of the fix: change them, and list each one with why.
- Clean up only what *your* change made unused (imports, variables, functions).
- Keep the file's line endings (LF vs CRLF), encoding and indentation as they were. Rewriting a whole file can silently flip them and turn a 10-line change into a 100-line diff. (Git's "LF will be replaced by CRLF" warning comes from the machine's `core.autocrlf` setting, not your edit; check the file itself, e.g. with `file`, and look at `git diff --stat`.)
- Before finishing, look at the actual diff (`git diff`, or `diff` against a copy if there's no git). Every changed line should trace back to the request; if the whole file shows as changed, fix the line endings.
- Also check `git status` for files you never meant to touch. Builds, test runs, formatters and package installs often regenerate files (lockfiles, generated code, coverage reports); put those back unless the task needs them.

## 4. Define "done" and prove it

"It should work" is a guess. A passing check is a fact.

Turn the task into something checkable before starting:
- "Add validation" → tests for bad input fail, then pass
- "Fix the bug" → a test reproduces it, then passes
- "Refactor" → the same tests pass before and after
- "Make it faster" → measure first (time the real command/page/query, and a baseline like an empty run). Done = before and after numbers. If the measurement shows no real problem, report the numbers, change nothing, and ask what exactly feels slow

For multi-step work, write a short plan with a check per step:
```
1. <step> → check: <how you'll know it worked>
2. <step> → check: <...>
```

Grow the change in small steps: make one piece work and check it before adding the next. A big change written in one go fails in ways that are hard to untangle.

Check at the level where the problem was seen. A bug reported from using the product ("I click it and nothing happens", "the command prints the wrong total") isn't proven fixed by a unit test alone: also drive the real thing — a UI or end-to-end test through the real screen, the running app via a browser or device tool, or the actual CLI/API with the reported input. If you can't, say exactly what a person should do to confirm it.

Put scratch files (test data, timing runs, repro folders) in a fresh, uniquely named temp directory and delete it once you have the results you need (not chained onto a command that might fail) — other sessions may be using the same scratch space.

Then actually run the checks and report the real result — including failures. Never claim it works without having run it.
