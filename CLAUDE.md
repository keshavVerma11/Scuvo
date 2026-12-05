@AGENTS.md

# Scuvo

Scuvo makes weight-sensing serving tools for small independent food shops (bowl, poke, burrito, meal-prep). Each scoop's grams × the batch's nutrition per gram gives measured macros for every order. Tagline: "Every scoop, measured."

Read these before working:
- `docs/spec.md` — v1 product spec (source of truth for behavior)
- `docs/demo-scope.md` — what the current web demo includes
- `docs/one-pager.md` — business context

## Current goal

A clickable web demo with a **simulated scale** (no hardware yet). Five screens: owner recipe setup, serving line (tablet), live macro screen, receipt + customer view, owner portion report. See `docs/demo-scope.md`.

## Stack

- Next.js (App Router) + React + TypeScript, `src/` layout
- Plain CSS modules; no UI library unless an issue asks for one
- No backend yet: demo data lives in `src/lib/` and browser state
- Deployed on Vercel; every PR gets a preview link

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build (must pass before a PR)
- `npm run lint` — ESLint (must pass before a PR)
- `npm test` — unit tests (add Vitest when the first logic lands)

## Rules

1. **Nutrition math lives in one place** (`src/lib/nutrition.ts`) and always has unit tests. Per-gram value = recipe total ÷ cooked batch weight. Order macros = Σ(grams × per-gram value) + Σ(count × per-unit value).
2. **The scale is an interface.** All weight readings go through one `ScaleSource` abstraction so the simulated scale can be swapped for a Bluetooth scale later without touching screens.
3. Customers see one exact number per macro (no ranges). Copy says "measured by weight".
4. Screens must work on a tablet in landscape (1024×768) and on a phone for the customer view.
5. One issue per branch and PR. Branch name: `issue-<number>-<short-name>`. Keep PRs small.
6. Don't add features that aren't in the issue. If something in the spec is unclear, ask in the PR description instead of guessing.
7. No secrets in the repo.

## Agents

- `developer` (`.claude/agents/developer.md`) — builds an issue end to end and opens a PR
- `reviewer` (`.claude/agents/reviewer.md`) — reviews a PR against the spec and this file
- `issue-writer` (`.claude/agents/issue-writer.md`) — turns Keshav's feature ideas into issues, filed only after his OK

Keshav is the PM: he decides what goes into issues and merges PRs. Agents never merge.
