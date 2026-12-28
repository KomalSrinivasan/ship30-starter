# Day 3: System prompts and few-shot examples

Brief: https://theagenticdev.dev/ship30/day/3

Build `classify`: label a support ticket as `bug`, `feature_request`, `billing`, `question`, or `unknown`.

Files for today (repo root):

```
prompts/classify.md     # you write this, the system prompt
prompts/examples.jsonl  # you write this, 3+ lines like {"text": "...", "label": "bug"}
data/tickets.jsonl      # provided, 20 labelled tickets
classify.py             # or classify.mjs
evidence/day-03.json    # 20 results plus accuracy
```

Contract entry:

```json
"3": { "classify": "python classify.py" }
```

Node: `"classify": "node classify.mjs"`.
