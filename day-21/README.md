# Day 21: Evals

Brief: https://theagenticdev.dev/ship30/day/21

Build `eval`: run your day 17 answer logic over the golden set, write `eval/report.json`, and gate CI on a replayed recording.

Files for today (repo root):

```
eval.py                     # or eval.mjs
eval/recorded.jsonl         # one real run
eval/report.json
data/golden.jsonl           # from day 15
.github/workflows/ci.yml    # add the eval step
README.md                   # add an "## Eval" section
```

Contract entry:

```json
"21": { "eval": "python eval.py" }
```

Node: `"eval": "node eval.mjs"`.
