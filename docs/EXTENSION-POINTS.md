# Extension points

Declared at Stage 0 so later stages attach without reshaping the core. Nothing here
is built yet, and nothing here is a promise about cost or availability.

## Discord

The social/events layer: voice, movie watch-parties, CTF rooms, level channels,
announcements, RSVP. It mirrors forum standing into roles; the forum database stays
the source of truth. Every public proof page must work without Discord.

The old `docs/index.html` prototype imports the Discord Embedded App SDK from a CDN.
That import is what this rebuild removes: it is a third-party runtime on every page
load. The Discord Activity should embed the real public URL, not a demo.

## Events and RSVP

`activities` table plus a scheduling surface. The 24-film curriculum fits as 24 rows,
each with its debrief query.

## Charts and moving lines

Server-rendered inline SVG sparklines from D1 aggregates, cached on the row. No
client chart library — it would add weight to a phone on a weak connection, which is
the one thing the design cannot afford.

## External leaderboard connectors

One snapshot job per platform, respecting each platform's terms: API where offered,
public profile otherwise, never a password, never private data. Every snapshot is
dated and every formula versioned and published. `data/formula/leaderboard-v0.json`
is the current (proposed) version.

## Anatomy figures and Wrap animations

The `anatomy` skill is installed at `~/.agents/skills/anatomy` (source:
`wheresryan22/anatomy`). It builds isometric SVG figures that explain a technical
idea as a physical object.

Intended use: forum explanatory figures, progress instruments, and the Weekly and
December Wrap. **Real ledger numbers only** — a figure must render an actual value
from the events table, never a decorative placeholder.

Known limitation on this machine: the skill's checks spawn Chrome, and Chromium here
is a snap stub that is not installed, so its test suite cannot run yet. Installing
Chromium is outside the free-only/approval gate and is not done.

## Badges and Credly

Badges render as self-generated static SVG — free, and it looks the same as a hosted
issuer. Credly registration is **unknown**: issuer eligibility, cost and requirements
are unverified, and the free-only gate applies. Do not promise a Credly badge until
that is checked.

## CV generator

The personnel record assembles from `cv_entries`. The rule is in the schema, not the
template: `verified_at` is NOT NULL and cannot be empty, so an unverified claim cannot
be written into a CV at all.
