# Ship 30 starter

Ship 30 is a free 30-day AI build challenge run by TheAgenticDev, from 1 to 30 January 2027, with demo day on 31 January. Each day you build one small, working piece: a model client, a token budgeter, a classifier, a schema-checked extractor, and more. Every task passes or fails on hidden tests.

Challenge page and daily briefs: https://theagenticdev.dev/ship30

This repo is the template you build days 1 to 23 in. One repo holds all of them.

## Start here

1. Click **Use this template** at the top of this page, then **Create a new repository**.
2. Keep it **public**. The grader can only read public repos.
3. Clone your new repo and open `day-01/README.md`.

## How the repo is laid out

```
ship30.json         # the contract: your username, runtime, install command, one command per day
.env.example        # variable names only; copy to .env
requirements.txt    # Python deps (Node users create package.json on day 1)
prices.json         # day 2 fixture
data/               # sample inputs for days 2, 3, 5 and 6
schemas/            # day 5 receipt schema, do not edit
review/             # day 11 pull request to review, do not edit the patch
legacy/             # day 13 grades code to refactor, day 14 upload code to fix
uploads/            # day 14 output folder
corpus/             # day 15 to 21 help-doc chunks, do not edit
day-01/ ... day-23/ # one folder per day; each links to its brief, which opens on that day
```

`legacy/upload.py` and `legacy/upload.js` are insecure on purpose. They exist so you can practise fixing them on day 14. The key inside is fake and the report URL can never resolve.

Your code lives in the repo root. The grader reads `ship30.json`, `prompts/`, `evidence/`, `AI_LOG.md` and the rest from there, so keep the paths the briefs give you. The `day-NN/` folders are guides; put your own notes in them if that helps.

## Submitting

1. Add the day's entry to `ship30.json` (each brief shows the exact line).
2. Commit and push.
3. Paste your repo URL on that day's page, for example https://theagenticdev.dev/ship30/day/1.

The platform pins your latest commit when you submit and runs the hidden tests against it.

## Rules

- Do your own work. Using AI to help write code is fine, and day 7 is built around it. Copying another learner's repo is not.
- Your repo must be public. A private repo cannot be graded.
- Never commit secrets. The grader scans your full git history, and one leaked key fails the day.

## Free model APIs

Every task works on a free tier. All of these speak the OpenAI-compatible chat API, so the same client code works with each one; switching is a change to `.env`.

| Provider | Base URL | Docs |
|---|---|---|
| Google AI Studio (Gemini) | `https://generativelanguage.googleapis.com/v1beta/openai/` | https://aistudio.google.com/docs/openai |
| OpenRouter (`:free` models) | `https://openrouter.ai/api/v1` | https://openrouter.ai/docs/quickstart |
| Groq | `https://api.groq.com/openai/v1` | https://console.groq.com/docs/openai |
| Ollama (runs on your laptop) | `http://localhost:11434/v1` | https://docs.ollama.com/api/openai-compatibility |

Free limits change often. Check the provider's console before you start. No task needs more than 50 calls in a day.

## API keys

Keys go in `.env`, which `.gitignore` already covers.

```bash
cp .env.example .env
# then fill in LLM_BASE_URL, LLM_API_KEY and LLM_MODEL
```

Ollama has no key. Set `LLM_API_KEY=ollama` (any non-empty value works).

If a key ever lands in a commit, deleting the file later is not enough because it stays in history. Revoke the key in the provider's console and create a new one.

## How to run

Replace this section on day 1 with the commands someone needs to run your project, for example:

```bash
pip install -r requirements.txt
cp .env.example .env
python ask.py "What is a token in one sentence?"
```

## License

MIT. See `LICENSE`.
