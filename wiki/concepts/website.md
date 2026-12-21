---
title: The Website (Astro Starlight)
created: 2026-12-21
updated: 2026-12-21
type: concept
tags: [site, component, content]
sources: [raw/source-index.md]
confidence: high
---

# The Website

Astro Starlight docs site in `~/dojo-forum/website`, base path `/dojo-forum`, deployed to GitHub
Pages by `.github/workflows/deploy.yml`. Repo: `nacss-dojo-sdu/dojo-forum`.

## Sections (sidebar)

Start Here (onboarding) · Roadmap · Living Handbook · Accountability & Roster · The Dojo ·
Legacy · Signal · The Director's Brief.

## Key components

| Component | Reads | What it does |
|---|---|---|
| `ShiLeaderboard` | `data/shi-leaderboard.json` | weighted SHI, level/board filter |
| `ShowcaseGrid` | `data/showcase.json` | verified repos/papers |
| `CoffeeFund` | `data/coffee-treasury.json` | progress bar or pending state |
| `TenureCountdown` | `data/tenure.json` | days left, milestones |
| `TrailerBanner` | `data/events.json` | hero trailer strip |
| `HnFeed` | HN Algolia API (client) | live front page |
| `GithubBoard` | GitHub API (client) | org repos |
| `StudentProfile` | GitHub API + `data/netacad-profiles.json` | public GitHub + internal NetAcad |
| `PodcastPlayer` | `data/podcast.json` | audio list |
| `ImpactReport` | `data/impact-report.json` | quarterly metrics |
| `ShiGauge` | `public/anatomy/shi-gauge.html` | anatomy isometric figure |

## Rules that break the build

Quote frontmatter strings containing `: `. One file per route (`.md` vs `.mdx` duplicate id).
Component imports: `../../../components/X.astro` from a section folder. Base path must be in every
in-content link.

## Automation

- `validate-data.yml` — validates JSON on PR/push (`scripts/validate-data.mjs`).
- `notify-discord.yml` — posts merged commits to Discord if `DISCORD_WEBHOOK_URL` exists.

Related: [[shi]], [[medals]], [[open-gaps]]
