# Day 13: Refactor legacy code with AI

Brief: https://theagenticdev.dev/ship30/day/13

Refactor `legacy/grades.py` (or `legacy/grades.js`) without changing what it prints. Write characterisation tests first and commit them before you touch the legacy file. The grader checks that order.

Files for today:

```
legacy/grades.py        # provided, refactor this (Python)
legacy/grades.js        # provided, refactor this (Node)
legacy/sample.csv       # provided
legacy/QUIRKS.md        # you write this, 3+ quirks
tests/test_grades_characterisation.py   # or tests/grades-characterisation.test.mjs, 8+ tests
```

Try it before you change anything:

```bash
python legacy/grades.py legacy/sample.csv
```

Contract entry:

```json
"13": { "grades": "python legacy/grades.py" }
```

Node: `"grades": "node legacy/grades.js"`.
