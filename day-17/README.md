# Day 17: RAG with citations

Brief: https://theagenticdev.dev/ship30/day/17

Build `answer`: retrieve the top 4 chunks, answer only from them, cite the chunk ids, and skip the model call when nothing scores high enough.

Files for today (repo root):

```
answer.py                    # or answer.mjs
rag_core.py                  # from day 16
prompts/answer.md
schemas/answer.schema.json   # you write this
evidence/day-17.json
```

Contract entry:

```json
"17": { "answer": "python answer.py" }
```

Node: `"answer": "node answer.mjs"`.
