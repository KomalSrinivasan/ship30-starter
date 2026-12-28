# Day 14: Secure coding with AI

Brief: https://theagenticdev.dev/ship30/day/14

Fix `legacy/upload.py` (or `legacy/upload.js`). It is a teaching sample with four planted problems: a hardcoded key, a shell command built from user input, a path traversal hole, and unpinned dependencies.

The key in the file is fake and the report URL uses the reserved `.invalid` domain, so nothing real leaks and no real server is called. Still, run the unfixed file only on test files you made yourself.

Files for today:

```
legacy/upload.py      # provided, fix this (Python)
legacy/upload.js      # provided, fix this (Node)
uploads/.gitkeep      # provided, files land here
requirements.txt      # or package.json + package-lock.json, pin every version
SECURITY.md           # you write this
```

Contract entry:

```json
"14": { "upload": "python legacy/upload.py" }
```

Node: `"upload": "node legacy/upload.js"`.
