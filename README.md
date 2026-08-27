# Rapta — Local Live Preview

This project is a static site. Use a small local server to enable a live preview with automatic reload.

Quick start

- Using npm (recommended):

```bash
npm start
```

This runs `npx live-server --port=3000 --open=./index.html`. If you prefer BrowserSync, run:

```bash
npm run start:bs
```

- Without npm, using Python 3 built-in server:

```bash
python -m http.server 8000
```

Open http://localhost:8000 (or http://localhost:3000 for the npm scripts).

Notes

- `npx` will download `live-server` or `browser-sync` on demand if they are not installed globally. You can install them globally if you prefer:

```bash
npm i -g live-server
# or
npm i -g browser-sync
```

- There's also a VS Code task to run `npm start` (see `.vscode/tasks.json`).
