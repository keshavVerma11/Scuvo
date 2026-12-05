# Scuvo

*Every scoop, measured.*

Weight-sensing serving tools that give small food shops measured macros for every order. This repo holds the web demo (simulated scale), the product docs, and the Claude agents that help build it.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Docs

- [One-pager](docs/one-pager.md)
- [v1 product spec](docs/spec.md)
- [Demo scope](docs/demo-scope.md)

## How work happens

1. Keshav writes an issue using the **Task** template, or describes the idea to the `issue-writer` agent, which drafts it and files it after his OK.
2. In Claude Code (desktop app Code tab or terminal), ask the `developer` agent to work on it. It opens a PR.
3. Ask the `reviewer` agent to review the PR (or enable automatic review, see `.github/workflows/claude-review.yml`).
4. Keshav checks the Vercel preview and merges.
