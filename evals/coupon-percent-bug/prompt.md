---
tags: [bug, python]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

the checkout total is wrong when people use the SAVE10 coupon, can you fix it. tests run with `python -m unittest`

Input files: shop/cart.py, shop/coupons.py, tests/test_cart.py, README.md
