# Day 7: Build with an AI coding assistant

Brief: https://theagenticdev.dev/ship30/day/7

Build `triage`: classify every ticket in a JSONL file through your day 4 client, stop cleanly at the daily limit, and write 3+ offline tests plus `AI_LOG.md`.

Files for today (repo root):

```
llm_client.py         # shared code for ask, classify and triage
triage.py             # or triage.mjs
tests/test_triage.py  # or triage.test.mjs, 3+ tests with a fake client
AI_LOG.md
```

`AI_LOG.md` needs these headings, each with at least 2 sentences:

```
## Goal
## Tool used
## Prompts that worked
## What I rejected and why
## A bug the AI introduced (or the closest call)
```

Contract entry (add `pytest` to `requirements.txt`, or `vitest` to your dev dependencies):

```json
"7": { "triage": "python triage.py", "test": "pytest -q" }
```

Node: `"triage": "node triage.mjs", "test": "npx vitest run"`.
