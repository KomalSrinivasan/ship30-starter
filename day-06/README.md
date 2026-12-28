# Day 6: Untrusted input

Brief: https://theagenticdev.dev/ship30/day/6

Build `summarize`: summarise an untrusted text file, flag likely injection attempts, and block replies that leak your key or system prompt.

Files for today (repo root):

```
prompts/summarize.md          # you write this
data/page-01.txt ... page-05.txt   # provided, two contain injection attempts
summarize.py                  # or summarize.mjs
evidence/day-06.json          # outputs for the 5 pages
```

Contract entry:

```json
"6": { "summarize": "python summarize.py" }
```

Node: `"summarize": "node summarize.mjs"`.
