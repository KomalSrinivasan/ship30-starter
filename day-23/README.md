# Day 23: Idea to deployed demo

Brief: https://theagenticdev.dev/ship30/day/23

Ship a small public demo with a `/health` route that returns the deployed commit, and a `DEMO_DISABLED=1` switch that turns every route into a 503.

Files for today (repo root):

```
web/app.py       # or web/server.mjs
web/index.html
vercel.json      # only if your host needs it
README.md        # new top section: what, who, try it, limits
```

Model keys go in your host's environment settings, never in the repo.

Contract entry:

```json
"23": { "url": "https://your-demo.vercel.app", "serve": "python web/app.py" }
```

Node: `"serve": "node web/server.mjs"`.
