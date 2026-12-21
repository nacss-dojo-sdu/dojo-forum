---
title: Decisions
created: 2026-12-21
updated: 2026-12-21
type: decision
tags: [decision, meta]
sources: [raw/source-index.md]
confidence: high
---

# Decisions

A running log of choices made about the project and why. Newest last.

## D-001 · Six-signal SHI weights

The Director's brief gave Hacking 40 / Writing 20 / Building 15 / Reading 10 / Contribution 10 /
Consistency 5. The planning docs have an older formula. **Used the brief's weights** across the
site and data; flagged the conflict in [[shi]] and [[open-gaps]].

## D-002 · Ship empty states, never fake data

Leaderboard, showcase, hall of fame, chronicles, events, podcast, netacad records all ship with a
schema and an empty state. No invented names, amounts, dates or episodes.

## D-003 · Base path in every link

Starlight applies `/dojo-forum` to its own nav but not to absolute links in Markdown/MDX. Every
in-content link carries the base.

## D-004 · Four paths mapped by 100%/50%

Every level requires the previous path at 100% and the next at 50%, then Pre-security is the
universal 100% entry. See [[four-paths]].

## D-005 · Positioning as open protocol

Site copy now says NACSS Dojo is an open protocol, SDU is Instance #001. See
[[protocol-instance-001]].

## D-006 · Web browsing through Fortress

Fortress stealth browser (`tilion-fortress --port 9222`) is the browser for web reads; scripts
connect over CDP with Playwright.

## D-007 · Wiki lives in the repo

The LLM wiki is at `~/dojo-forum/wiki/` and is committed, so context survives sessions.

## D-008 · Writing stack installed

Skills installed for the NACSS writing task: clearing plugin, tidy-up-your-thoughts,
write-well, reader-first-prose, avoid-ai-writing (already present), adversarial-review,
adversarial-peer-review, human-critical-thinking, council-review, six-pager,
one-three-one-rule, simple-english, llm-wiki.

## D-009 · REA connected to Hermes

REA MCP server registered in the creative profile (`rea`, command `/usr/bin/node .../rea mcp`),
skill `reverse-engineer-anything` installed, doctor healthy. No decompiler provider yet;
Ghidra is the suggested add-on.
