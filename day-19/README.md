# Day 19: MCP server

Brief: https://theagenticdev.dev/ship30/day/19

Wrap your day 16 search in a stdio MCP server with one read-only tool, `search_docs`.

Files for today (repo root):

```
mcp_server.py   # or mcp-server.mjs
rag_core.py     # day 16 search, imported here
evidence/day-19.json
```

Contract entry:

```json
"19": { "mcp": "python mcp_server.py" }
```

Node: `"mcp": "node mcp-server.mjs"`.
