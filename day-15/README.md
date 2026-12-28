# Day 15: Inception: frame the problem

Brief: https://theagenticdev.dev/ship30/day/15

Frame a docs assistant for Tallynote, a made-up study notes app, and write the 20 golden questions that will judge it on day 21. No model calls today.

Files for today:

```
corpus/chunks.jsonl   # provided, 50 help-doc chunks, do not edit
aidlc/inception.md    # you write this
data/golden.jsonl     # you write this, 20 rows
```

Read the chunks closely. One of them carries instructions aimed at a model, and your Risks section should name it.

Contract entry:

```json
"15": { "inception": "aidlc/inception.md", "golden": "data/golden.jsonl" }
```
