---
title: Genesis Constitution
description: The living rules of NACSS Dojo — membership, roles, the twelve restraints, and how they are enforced.
---

<p class="ab-eyebrow">HANDBOOK · GENESIS CONSTITUTION</p>

Rules decide whether a rank means anything. This is the rulebook the dojo runs on: membership, roles, the twelve restraints, and how each one is enforced.

<div class="l2-strip">
  <div class="l2-cell"><p class="l2-k">Version</p><p class="l2-v">v0.1.0</p></div>
  <div class="l2-cell"><p class="l2-k">Written</p><p class="l2-v">21 Dec 2026</p></div>
  <div class="l2-cell"><p class="l2-k">Offices</p><p class="l2-v">4</p></div>
  <div class="l2-cell"><p class="l2-k">Restraints</p><p class="l2-v">12</p></div>
</div>

This page states the rules in plain language. The platform implementation is in [Compliance](/dojo-forum/roster/compliance/).

## 1. Purpose

The dojo exists to run one standard for cybersecurity students at Southern Delta University: a four-year compressed path, evidence-based progression, a scoreboard that can be audited, and a culture where review is normal rather than exceptional.

## 2. Membership

| Class | Who | Access | Voting | Data retention |
|---|---|---|---|---|
| Active | Enrolled cybersecurity students, 100L–400L | Full platform, labs, leaderboard | Yes | Enrolled + 12 months |
| Alumni | Graduated members who opt in | Forum read/post, alumni channel, mentor role, leaderboard archive | Advisory only | Until opt-out |
| Faculty | Sponsor and department staff | Read, oversight, audit summaries | Veto on charter | Per university policy |
| Partner | Vetted firms, 30-day scoped access | One resource, no personal data | No | Contract term only |
| Guest | Event participants, public | Public forum read, event scoreboard | No | Event only |

Past students are served by the alumni channel, mentor roster, archived leaderboard, magazine archive, and the right to return for labs and CTFs.

One person, one account, one primary role. Additional roles are additive and capped at two. `OWNER` cannot grade or verify their own records. `ADMIN` cannot modify the audit log. `EDITOR` cannot access grades or personal data. Partner access expires automatically after 30 days unless renewed.

## 3. The four offices

| Office | Owns | Hours per week |
|---|---|---|
| Director | Charter, sponsor, money, external relations, newsletter | 5 |
| Programs deputy | Typing Gauntlet, belts, CTF squad | 3 |
| Operations deputy | Forum, mesh, VMs, SHI database, audit | 3 |
| Editor deputy | Magazine versions, newsletter, promotion-gate deck | 3 |

The Director does not run day-to-day operations. If the Director is doing the work, the structure has failed.

## 4. Roles

`OWNER` (Director) · `ADMIN` (Operations) · `EDITOR` · `BELT_OFFICER` (one per level) · `SQUAD` · `MEMBER` · `ALUMNUS` · `SPONSOR` (faculty) · `PARTNER` · `GUEST`.

Access is granted by role, never by request alone. A role grants the minimum needed for its task. Default is deny.

## 5. The twelve restraints

1. **Least privilege.** Default deny; a role grants the minimum.
2. **Separation of duties.** No self-verification, no self-grading, no one grading their own record.
3. **Consent.** Signed before any data enters the SHI index: what is collected, why, who sees it, how long, how to withdraw.
4. **Purpose limitation.** Grades are used only for academic weighting and are never published individually.
5. **Retention.** Enrolled + 12 months; alumni only with opt-in; complaints 24 months, then anonymised.
6. **Audit.** Every role, grade, verification, and score write appends to an immutable log: actor, action, target, before, after, time, reason. No deletes.
7. **Break-glass.** Emergency access is logged, expires in 24 hours, and notifies the sponsor within 24 hours.
8. **Offboarding.** Graduation, resignation, or removal revokes access within 24 hours; the device leaves the mesh; the VM is destroyed; data is retained per policy.
9. **Partner scoping.** 30 days, one resource, signed agreement, no personal data.
10. **No shadow IT.** No personal-data spreadsheets. All student data lives in approved systems.
11. **Right to correction.** Dispute, correction within 7 days, appeal to the sponsor.
12. **Incident response.** Access frozen within one hour, sponsor notified within 24 hours, affected students within 72 hours, post-mortem within 14 days.

## 6. Enforcement points

- **Forum:** groups per role, category security, two-factor authentication for owner and administrator accounts.
- **Mesh network:** tag-based access control, default deny, members cannot reach administrative services.
- **Database:** row-level security; self-reads by owner, officer reads by role claim; the service key is held only by operations; no direct deletes.
- **Virtual machines:** one per user, snapshots, session reset, no clipboard or USB passthrough.
- **Repository:** branch protection on the main branch, releases tagged, editor writes through pull requests.

## 7. Promotion and the Feynman check

Promotion to squad, officer, or alumnus-mentor requires a Feynman check: explain a tiered list of cybersecurity terms in plain language to a peer, recorded. Tiers scale with level — 100 terms for 100L, 200 for 300L, 300+ for officers. Two reviewers score each explanation on a 0–5 rubric across accuracy, simplicity, example, and jargon; the pass standard is an average of at least 3.5. Retakes are allowed, fees are not, failure is not publicised, and appeals run to the sponsor.

The purpose is to prevent title inflation and to produce verifiable teaching artifacts.

## 8. Data protection

The dojo aligns with the Nigeria Data Protection Act 2023: consent, purpose limitation, data minimisation, retention, and security. Scores and ranks are published; grades and personal data are not. Individual grades are never published.

## 9. Amendment

The constitution is versioned. Amendments need the sponsor, the student representatives, and a vote, and are recorded in the changelog with the reason. A critical version may be issued as a patch note when the change is urgent and the vote follows.

## 10. Open items

The medal criteria are published as a separate handbook page. The 3×3 resource curation matrix is still being specified and will be published when its axes are confirmed.

## 11. The ledger

| Ledger field | Value |
|---|---|
| Pull request file | `docs/src/content/docs/handbook/genesis-constitution.md` |
| Evidence | Rule text, the reason, and the vote record |
| Reviewer team | `@standards-vetters`, the sponsor, the student representatives |
| Approvals | 2, and the sponsor's veto is recorded, not silent |
| Recorded in | Changelog entry with the version |
| Badge unlocked | — |