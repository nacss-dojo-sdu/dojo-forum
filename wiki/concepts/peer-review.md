---
title: Unmanaged Peer Review via Pull Requests
created: 2026-12-21
updated: 2026-12-21
type: concept
tags: [review, doctrine]
sources: [raw/source-index.md]
confidence: medium
---

# Unmanaged Peer Review

Review is not run by a moderator. It runs through GitHub pull requests: branch protection on
`main`, required reviewers, and a record of who reviewed what.

## What the workflow enforces

- Nothing merges without a review from someone other than the author.
- Rank promotion and showcase submissions use PR templates (`.github/PULL_REQUEST_TEMPLATE/`).
- CODEOWNERS sends handbook, roadmap and data changes to the directorate.
- The audit trail is the PR history itself.

## Status of the model

The planning files do not contain a written "unmanaged enforcement" model. The site describes the
PR workflow, and the server-side CI added on 21 Dec validates the JSON data on every PR/push
(`.github/workflows/validate-data.yml`). The specific escalation rule for unassigned PRs is
**OPEN** — see [[open-gaps]].

Related: [[sdu-standard]], [[website]], [[governance-policy-track]]
