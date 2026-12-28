# Day 9: Build from the spec with AI

Brief: https://theagenticdev.dev/ship30/day/9

Build `notes summarize` from your day 8 spec. The grader runs your own acceptance criteria against it.

Files for today (repo root):

```
notes.py                     # or notes.mjs: argument parsing only
notes_core.py                # or notes_core.mjs: the logic
prompts/notes_summarize.md
schemas/summary.schema.json  # you write this
specs/                       # from day 8
evidence/day-09.json
```

Contract entry:

```json
"9": { "notes": "python notes.py" }
```

Node: `"notes": "node notes.mjs"`.
