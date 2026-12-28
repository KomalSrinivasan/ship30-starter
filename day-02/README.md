# Day 2: Tokens, context and cost

Brief: https://theagenticdev.dev/ship30/day/2

Build `budget`: trim a chat history to fit a context window and price it. No model calls today.

Files for today (repo root):

```
budget.py           # or budget.mjs, you write this
prices.json         # provided; the grader may swap in its own copy, so read it at run time
data/chat.jsonl     # provided sample history
```

Try it:

```bash
python budget.py data/chat.jsonl --context 1000 --reserve 200
```

Contract entry:

```json
"2": { "budget": "python budget.py" }
```

Node: `"budget": "node budget.mjs"`. Count characters with `[...text].length`, not `text.length`.
