# Agile Dev Kit

Two skills that make Claude work like a disciplined senior dev on an agile team:

| Skill | What it does |
|-------|--------------|
| **agile-workflow** | The *process*: story → tests → build → done. Bugs get reproduced before they're fixed. |
| **antivibecode** | The *coding behavior*: think first, keep it simple, change only what's needed, prove it works. |

## The big picture

```
 IDEA ──► STORY ──► TEST PLAN ──► BUILD ──► DONE CHECK ──► PR ──► SHIP
  "I want    who/what/why   each acceptance   small, simple,   every criterion   linked to
   login"    + acceptance   criterion gets    surgical code    proven, tests     the story
             criteria       a test            (antivibecode)   pass

 BUG ──► REPORT ──► FAILING TEST ──► ROOT CAUSE ──► FIX ──► TEST PASSES ──► DONE CHECK
```

You don't need to know agile. Just talk normally; Claude picks the right step.

## What to say

| You say | Claude does |
|---------|-------------|
| "I want users to reset their password" | Writes a user story with acceptance criteria, sizes it |
| "This feature is huge, break it down" | Splits it into small shippable stories |
| "Plan this week's work" | Sprint plan from your backlog |
| "Build story 3" | Test plan → code (simple & surgical) → done check |
| "Login is broken when…" | Bug report → failing test that reproduces it → fix |
| "Is this done?" | Checks every criterion with real proof, not vibes |
| "Write the PR" | PR description from the actual diff |
| "Standup" / "retro" | Summary from your git history |

Or call them directly: `/agile-workflow`, `/antivibecode`.

## Install

In Claude Code:

```
/plugin marketplace add Rmandal01/agile-dev-kit
/plugin install agile-dev-kit@agile-dev-kit
```

Restart Claude Code. Works in any project and language.

- **Cost:** ~350 tokens added to each session; each skill loads (~1–2k tokens) only when it's used.
- **No dependencies.** If you also have the `superpowers` plugin, the skills will use its debugging / TDD / verification skills for bigger jobs; without it they work on their own.
- **Safe by default:** the skills never create or update tickets in Jira/Trello/GitHub without asking.

## Evals

`evals/` holds 6 test cases (bug fixes, a bug that doesn't reproduce, an over-engineering request, a vague "make it faster", a vague feature). Each runs with and without the plugin and is scored by graders.

```
claude plugin eval . --scaffold --allow-tools Write Edit Bash --runs 3
```

Needs a shell sandbox (Linux, macOS, or WSL on Windows).

## License

MIT, see [LICENSE](LICENSE).
