# Huy Tran — The Workbench

Personal site of Huy Tran, senior frontend engineer. It's organised as an engineer's workbench:

- **Notes** (`/notes`) — a digital garden. Each note is marked *Sketch*, *Prototype* or *Shipped*, carries planted / tended dates, and shows backlinks from other notes.
- **Lab** (`/lab`) — small interactive experiments that run in the page: *Intent → UI*, *Pendulum* and *Type scale*.
- **Projects** (`/projects`) — short case studies: context, what I built, the hard part, the outcome.
- **About & CV** (`/about`) — the full CV, which prints as a one-page A4 résumé.

## Hidden details

- **Blueprint mode** — hold `B` on any page (or use the link in the footer on touch devices) to see the 8-point grid, component outlines, their sizes and short layout notes. Add `data-bp="Name"` and optionally `data-bp-note="…"` to any element to annotate it.
- **Explorer's map** — the footer tracks which notes a visitor has read (in `localStorage`). Reading every note unlocks a hidden lab experiment, the *Drafting table* at `/lab/drafting-table`.
- **Print-ready CV** — printing `/about` (or "Print or save as PDF") produces a clean one-page résumé via `print:` styles.

## Run it locally

This project uses [pnpm](https://pnpm.io). The version is pinned in `package.json`, so with Corepack enabled (`corepack enable`) the right one is picked up automatically.

```bash
pnpm install
pnpm dev         # http://127.0.0.1:4317
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm typecheck`, `pnpm format`.

## Editing content

| What | Where |
| --- | --- |
| Name, intro, "Now" line, experience, skills, links | `src/content/profile.ts` |
| Project case studies | `src/content/projects.ts` |
| Lab experiment descriptions | `src/content/lab.ts` (components in `src/components/lab/`) |
| Notes | `content/notes/*.md` |

A note is a Markdown file with frontmatter:

```md
---
title: Guardrails before auto-merge
summary: One sentence shown in lists.
stage: prototype # sketch | prototype | shipped
planted: 2026-03-04
tended: 2026-11-18
tags: [agents, ci]
---

Body in Markdown. Link to another note with [[other-note-slug]].
```

New notes automatically appear in the notebook, the explorer's map and the backlinks of any note they link to.

## Stack

Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), `react-markdown`, `next-themes`. Every page is statically generated.
