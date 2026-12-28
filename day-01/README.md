# Day 1: Hello, model

Brief: https://theagenticdev.dev/ship30/day/1

Build `ask`: a question goes in, one JSON object comes out with `answer`, `model`, `usage` and `latency_ms`.

Your code goes in the repo root, not in this folder. The grader reads `ship30.json`, `README.md`, `.env.example` and `evidence/` from the root.

Files for today:

```
ask.py              # or ask.mjs, you write this
requirements.txt    # already here (openai, python-dotenv); Node uses package.json
.env.example        # already here, copy it to .env
evidence/day-01.json  # one real run against your provider
README.md           # add a "How to run" section
```

Setup:

```bash
# Python
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# Node (creates package.json and package-lock.json, which npm ci needs)
npm init -y && npm install openai dotenv
```

Contract entry in `ship30.json` (Python is the default in the stub):

```json
"1": { "ask": "python ask.py" }
```

For Node, set `"runtime": "node"`, `"install": "npm ci"` and `"ask": "node ask.mjs"`. Put your Ship 30 username in `username`.
