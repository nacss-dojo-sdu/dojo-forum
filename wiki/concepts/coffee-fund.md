---
title: Coffee Fund (10% Coffee)
created: 2026-12-21
updated: 2026-12-21
type: concept
tags: [finance, doctrine]
sources: [raw/source-index.md]
confidence: high
---

# The Coffee Fund

The 10% Coffee scheme: a contributor gives 10% of a bug-bounty payout to a transparent treasury.
It pays for electricity, member data, event costs, and rewards.

> "You drink the coffee, but the guild buys the machine."

## On the site

`src/data/coffee-treasury.json` + `src/components/CoffeeFund.astro`. Money is shown as a progress
bar. The file is `status: pending` with no raised/target figures — **OPEN** (needs the Director's
numbers). No figure is published until confirmed.

## Transparency rule

Every credit and debit is visible to members; the treasury is a public ledger. The planning files
describe a public GitHub ledger.

Related: [[sdu-standard]], [[open-gaps]]
