---
tags: [bug, node]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

when I do `todo done 1` it ticks off the wrong thing. I had milk and eggs, said done 1, and eggs got ticked. also kind of scared to use rm now

Input files: package.json, src/cli.js, src/store.js, src/todos.js, test/todos.test.js, README.md
