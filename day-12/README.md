# Day 12: CI with AI checks

Brief: https://theagenticdev.dev/ship30/day/12

Add a GitHub Actions workflow that runs lint, your day 10 tests and gitleaks on every push, with read-only permissions. Submit a commit whose run is green.

Files for today (repo root):

```
.github/workflows/ci.yml   # you write this
pyproject.toml             # Python, optional Ruff config
eslint.config.mjs          # Node only
```

`.github/workflows/smoke.yml` came with the starter. Leave it in place; it is separate from `ci.yml`.

Contract entry:

```json
"12": { "workflow": ".github/workflows/ci.yml", "lint": "ruff check ." }
```

Node: `"lint": "npx eslint ."`.
