# Day 5: Structured output

Brief: https://theagenticdev.dev/ship30/day/5

Build `extract`: receipt text in, JSON that matches `schemas/receipt.schema.json` out, with one repair attempt.

Files for today (repo root):

```
schemas/receipt.schema.json   # provided, do not edit
data/receipt-01.txt ... receipt-05.txt   # provided
extract.py                    # or extract.mjs
evidence/day-05.json          # outputs for the 5 receipts
```

Validator: `pip install jsonschema` (add it to `requirements.txt`) or `npm install ajv ajv-formats`.

Contract entry:

```json
"5": { "extract": "python extract.py" }
```

Node: `"extract": "node extract.mjs"`.
