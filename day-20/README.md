# Day 20: Agent loop with limits

Brief: https://theagenticdev.dev/ship30/day/20

Build `agent`: a planner that calls tools under step, call and loop limits, then one answer call with no tools that sees the retrieved chunks. Retrieved text never goes back to the planner.

Files for today (repo root):

```
agent.py             # or agent.mjs
tools/               # day 18 tools, plus search_docs
prompts/planner.md
prompts/answer.md    # from day 17
evidence/day-20.json
```

Contract entry:

```json
"20": { "agent": "python agent.py" }
```

Node: `"agent": "node agent.mjs"`.
