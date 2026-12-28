# Day 4: Reliable calls

Brief: https://theagenticdev.dev/ship30/day/4

Upgrade `ask` with retries, backoff, a timeout from `LLM_TIMEOUT_S` and a daily call limit from `LLM_DAILY_LIMIT`.

Files for today (repo root):

```
ask.py                # or a new ask_reliable.py; day 1 must keep passing
llm_client.py         # optional, the retry logic you will reuse
.gitignore            # already lists .ship30/ for the call counter
evidence/day-04.json  # three runs with LLM_DAILY_LIMIT=2
```

The counter lives in `$SHIP30_STATE_DIR/usage.json` (default `.ship30/`), keyed on the UTC date.

Contract entry:

```json
"4": { "ask": "python ask.py" }
```

Node: `"ask": "node ask.mjs"`. Turn off SDK retries (`max_retries=0` in Python, `maxRetries: 0` in Node).
