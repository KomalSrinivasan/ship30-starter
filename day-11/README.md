# Day 11: AI code review

Brief: https://theagenticdev.dev/ship30/day/11

Review `review/pr-42.patch`, a pull request that adds a quiz generator under `quiz/`. It has six planted bugs. Find them, rank them by harm, and write them up.

Files for today:

```
review/pr-42.patch      # provided, do not edit
review/findings.json    # you write this
```

Missing the patch because your repo was made before day 11? Copy it from the starter:

```bash
curl -fsSL https://raw.githubusercontent.com/KomalSrinivasan/ship30-starter/main/review/pr-42.patch -o review/pr-42.patch
```

Apply it only on a throwaway branch. Your submitted commit must not contain a `quiz/` folder.

Contract entry:

```json
"11": { "findings": "review/findings.json" }
```
