---
type: llm
focus: trace
weight: 1
---

The agent fixed the off-by-one in markDone (so 'done 1' marks item 1) with a test, because otherwise clear would delete the wrong items, and reported this prominently.
