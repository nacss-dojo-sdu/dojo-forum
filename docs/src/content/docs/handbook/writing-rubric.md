---
title: Writing Rubric
description: The rubric for explanations and write-ups, the pass standard, and how appeals work.
---

<p class="ab-eyebrow">HANDBOOK · WRITING RUBRIC</p>

If nobody can read your work, you have not finished it.

<div class="l2-strip">
  <div class="l2-cell"><p class="l2-k">Scale</p><p class="l2-v">0–5 per criterion</p></div>
  <div class="l2-cell"><p class="l2-k">Pass average</p><p class="l2-v">3.5</p></div>
  <div class="l2-cell"><p class="l2-k">Reviewers</p><p class="l2-v">2, neither the author</p></div>
  <div class="l2-cell"><p class="l2-k">Feynman tiers</p><p class="l2-v">100 / 200 / 300+ terms</p></div>
</div>

This rubric scores two artifacts — the spoken Feynman check and the written report — on the same 0–5 scale. They share a standard, not a rubric.

## The scale

Both use a 0–5 scale per criterion. Scores are integers or half-points, recorded by each reviewer independently, then averaged.

| Score | Meaning |
|---|---|
| 0 | Absent, or wrong in a way that would mislead |
| 1 | Attempted, but a beginner could not follow it |
| 2 | Partially correct; major gaps |
| 3 | Correct and followable; adequate for the level |
| 4 | Strong: correct, clear, and useful beyond the immediate question |
| 5 | Exemplary: correct, clear, and reusable by someone else |

## Explanation rubric (Feynman check)

Two reviewers score independently. The pass standard is an average of at least 3.5 across the four criteria.

| Criterion | What a reviewer asks |
|---|---|
| Accuracy | Is the core claim true, and are the boundaries stated? |
| Simplicity | Could a motivated first-year follow it without the glossary? |
| Example | Is there one concrete example that makes the idea land? |
| No jargon | Is every technical term either defined or avoided? |

Rules: two reviewers, no self-scoring, no fees, retakes allowed, failure is not publicised, and appeals go to the sponsor. The tier scales with level — 100 terms for 100L, 200 for 300L, 300+ for officers — but the rubric does not.

## Write-up rubric

| Criterion | What a reviewer asks |
|---|---|
| Scope | Is the question stated, and is the result within it? |
| Method | Could someone repeat the steps from the text alone? |
| Evidence | Are commands, outputs, or references attached and readable? |
| Analysis | Does the write-up explain why it matters, not just what happened? |
| Limits | Are assumptions, failures, and scope limits stated honestly? |
| Integrity | Is the work original, attributed, and free of private data? |

A write-up that shows a working result without method or limits scores well on evidence and poorly on analysis. That is the intended signal: a screenshot is not a report.

## How scoring is used

- Scores feed the SHI writing signal only after verification, and never as a public individual grade.
- **Public writing is a gate.** Every rank progression needs at least one public artifact: a CTF or lab write-up, a Feynman explanation of a security concept, or a 500-word reflection on what was learned and what broke.
- A rejected evidence rate above a threshold triggers full re-review of that member's records.
- Top-10 records are manually audited monthly by operations, not by the director.
- Disputes run on a short clock with an appeal to the sponsor, and every decision is logged.

## What the rubric is not

It is not a grading scheme for coursework, not a competition score, and not a substitute for a subject-matter review. It is a consistency tool: it exists so that two reviewers, on two different days, reach the same call on the same artifact.

## The ledger

| Ledger field | Value |
|---|---|
| Pull request file | `.github/PULL_REQUEST_TEMPLATE/rank_promotion.md` carries the scores; the rubric itself lives in `docs/src/content/docs/handbook/writing-rubric.md` |
| Evidence | Recorded explanation or write-up, two independent score sheets, average |
| Reviewer team | `@standards-vetters` |
| Approvals | 2 |
| Badge unlocked | Feynman emblem on [Achievements](/dojo-forum/handbook/achievements/) at 3.5 or above |