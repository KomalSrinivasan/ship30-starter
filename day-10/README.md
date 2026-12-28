# Day 10: Tests that do not need the internet

Brief: https://theagenticdev.dev/ship30/day/10

Test `notes_core` with a fake model client. The suite must pass with no network and no `LLM_*` variables, and cover 70% or more of `notes_core`.

Files for today (repo root):

```
notes_core.py         # client is now a parameter
tests/fake_llm.py     # or fake-llm.mjs
tests/test_notes.py   # or notes.test.mjs, 6+ tests
tests/test_triage.py  # from day 7, still passing
```

Contract entry (add `coverage` to `requirements.txt`):

```json
"10": {
  "test": "pytest -q",
  "coverage": "coverage run --include=notes_core.py -m pytest -q && coverage json -o coverage/coverage.json"
}
```

Node: `"test": "npx vitest run"` and `"coverage": "npx vitest run --coverage --coverage.include=notes_core.mjs --coverage.reporter=json-summary --coverage.reportsDirectory=coverage"`.
