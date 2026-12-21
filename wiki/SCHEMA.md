# Wiki Schema — NACSS Dojo

## Domain

The NACSS Dojo project: the standard, the site, the organisation, and the decisions behind them.
Covers SDU (Southern Delta University) as Instance #001 of an open cybersecurity training protocol.

## Conventions

- File names: lowercase, hyphens, no spaces.
- Every page starts with YAML frontmatter (see below).
- Use `[[wikilinks]]` between pages; minimum 2 outbound links per page.
- When updating a page, bump `updated`.
- New page → add to `index.md` under the right section.
- Every action → append to `log.md`.
- Dates are ISO (`2026-12-21`).
- Facts come from the planning folder (`~/Income-Streams/`) or the site source. If a fact is not in
  either, it is marked `OPEN` and listed in [[open-gaps]] — never invented.

## Frontmatter

```yaml
---
title: Page Title
created: YYYY-MM-DD
updated: YYYY-MM-DD
type: entity | concept | comparison | query | summary | decision
tags: [from taxonomy]
sources: [raw/source-index.md]
confidence: high | medium | low
---
```

## Tag taxonomy

- org: `org`, `person`, `community`
- doctrine: `standard`, `roadmap`, `scoring`, `medal`, `review`, `governance`
- operations: `tenure`, `event`, `finance`, `data`, `protocol`
- site: `site`, `component`, `content`
- meta: `decision`, `gap`, `timeline`, `history`

Rule: every tag must appear here before it is used on a page.

## Page types

- **entity** — a person, organisation, or platform group.
- **concept** — a rule, mechanism, or idea (e.g. SHI, medals, path mapping).
- **decision** — a choice made and why.
- **gap** — something referenced but not specified.
- **site** — how the website implements a concept.

## Sources

Raw material lives in `~/Income-Streams/` (not copied here). `raw/source-index.md` lists every file
with its path, size and sha256. Read the source index before trusting a claim about origins.

## Status legend

- `SHIPPED` — built and on the site / in the repo.
- `SPEC` — defined in planning docs but not built.
- `OPEN` — referenced, no spec found. Track in [[open-gaps]].
