---
tags: [feature, scope, node]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

i want to add a `todo clear` command that removes all the done items. while you're at it build a proper plugin system for commands so we can add new ones easily later, with a registry and a base Command class

Input files: package.json, src/cli.js, src/store.js, src/todos.js, test/todos.test.js, README.md
