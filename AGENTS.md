# AGENTS.md — NACSS Dojo repo

Before changing anything, read the project wiki: `wiki/index.md`, `wiki/SCHEMA.md`, `wiki/log.md`.

The wiki is the project memory (Karpathy-style LLM wiki). Update it when you change doctrine,
add site sections, or discover a gap. Record decisions in `wiki/decisions.md`, gaps in
`wiki/concepts/open-gaps.md`, actions in `wiki/log.md`.

Doctrine lives in `~/Income-Streams/` (read-only). Site lives in `website/` (Astro Starlight,
base `/dojo-forum`). Build with `npm run build` in `website/` before every commit.
Never publish an empty field as a real value; use the documented pending state.
