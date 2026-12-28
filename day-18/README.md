# Day 18: Tools and function calling

Brief: https://theagenticdev.dev/ship30/day/18

Build `agent-calc`: a model that can call `calculate` and `convert_units`, with argument checks, a safe evaluator (no `eval`) and a cap of 4 rounds.

Files for today (repo root):

```
agent_calc.py            # or agent-calc.mjs
tools/calculate.py       # safe evaluator
tools/convert_units.py
evidence/day-18.json
```

Contract entry:

```json
"18": { "agent-calc": "python agent_calc.py" }
```

Node: `"agent-calc": "node agent-calc.mjs"`.
