# Day 16: Embeddings and semantic search

Brief: https://theagenticdev.dev/ship30/day/16

Build `search`: embed the corpus once in batches of up to 25, cache the index under `.ship30/`, and return the top `k` chunks by cosine score.

Files for today (repo root):

```
corpus/chunks.jsonl   # from day 15
search.py             # or search.mjs
rag_core.py           # optional, shared retrieval code for days 17 to 21
.ship30/index.json    # git-ignored, never commit it
evidence/day-16.json
```

Add `LLM_EMBED_MODEL` to `.env.example`.

Contract entry:

```json
"16": { "search": "python search.py" }
```

Node: `"search": "node search.mjs"`.
