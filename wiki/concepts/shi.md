---
title: SDU Hacker Index (SHI)
created: 2026-12-21
updated: 2026-12-21
type: concept
tags: [scoring, doctrine]
sources: [raw/source-index.md]
confidence: high
---

# SDU Hacker Index (SHI)

A 0–100 score built from six weighted signals:

| Signal | Weight |
|---|---|
| Hacking | 40% |
| Writing | 20% |
| Building | 15% |
| Reading | 10% |
| Contribution | 10% |
| Consistency | 5% |

## Conflict in the record

The planning docs give a different formula: `SHI = 30·Lab + 20·CTF + 15·Writing + 15·Certs +
10·Community + 10·Academic`. The Director's brief for the site gave the six-signal weights above.
**The site uses the six-signal weights** (explicit instruction); the older formula is kept here
as [[open-gaps]] item.

## Anti-gaming controls

- One account per matric number.
- Verified evidence only; self-verification blocked by database constraint.
- Diminishing returns on repeated activity; weekly cap; decay on activity points.
- Monthly manual audit of the top 10; one student red-teams the index each semester.
- No individual grades published.

## Where it is implemented

`website/src/data/shi-leaderboard.json` (weights + records, currently empty) and
`src/components/ShiLeaderboard.astro` (weighted total, level/board filters).

Rendered as a machine in [[website]]: `dojo/shi-gauge.mdx` + `public/anatomy/shi-gauge.html`.

Related: [[sdu-standard]], [[medals]]
