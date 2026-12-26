---
title: Compliance
description: Who can access what, the twelve policies, and how the dojo enforces them.
---

<p class="ab-eyebrow">ROSTER · COMPLIANCE</p>

The rules only work if the machine enforces them. Compliance is the permission model behind the standard: deny-by-default, enforced in the software, and logged so every privileged action can be reconstructed.

<div class="l2-strip">
  <div class="l2-cell"><p class="l2-k">Roles</p><p class="l2-v">10</p></div>
  <div class="l2-cell"><p class="l2-k">Policies</p><p class="l2-v">12</p></div>
  <div class="l2-cell"><p class="l2-k">Default</p><p class="l2-v">Deny</p></div>
  <div class="l2-cell"><p class="l2-k">Audit log</p><p class="l2-v">Append-only</p></div>
</div>

This page is the plain-language summary. The authoritative rules are in the [Genesis Constitution](/dojo-forum/handbook/genesis-constitution/).

## 1. Roles

| Role | Who | Count (target) | Granted by |
|---|---|---|---|
| `OWNER` | Director of Research & Innovation | 1 | Institution (charter) |
| `ADMIN` | Operations deputy | 1 | Owner |
| `EDITOR` | Communications deputy and magazine editor | 1–2 | Owner |
| `BELT_OFFICER` | One per level, 100L–400L | 4 | Admin |
| `SQUAD` | CTF team members | 12–16 | Admin |
| `MEMBER` | Enrolled cybersecurity student | ~600 | Automatic on verification |
| `ALUMNUS` | Graduated members who opt in | Variable | Owner |
| `SPONSOR` | Faculty sponsor | 1–2 | Owner |
| `PARTNER` | Vetted external partner | ≤5 | Owner + signed agreement |
| `GUEST` | Event participants, public | Variable | Self-registration, read-only |

One person, one primary role; additional roles are additive and capped at two. `OWNER` cannot grade or verify their own records. `ADMIN` cannot modify the audit log. `EDITOR` cannot access grades or personal data. Partner access expires after 30 days unless renewed.

## 2. Permission matrix (condensed)

Legend: R read · W write (own) · A administer (others) · — none.

| Resource | OWNER | ADMIN | EDITOR | BELT_OFFICER | SQUAD | MEMBER | ALUMNUS | SPONSOR | PARTNER | GUEST |
|---|---|---|---|---|---|---|---|---|---|---|
| Public forum | R A | R A | R A | R | R | R W | R W | R | R | R |
| Academic category | R A | R A | R | R | R | R W | R | R | — | — |
| Complaints (anonymous) | R* | R* | — | — | — | W | W | — | — | — |
| Ideas and voting | R A | R A | R | R W | R W | R W | R W | R | — | — |
| Member roster | R A | R A | — | R (own level) | — | R (self) | — | R | — | — |
| Grades / CGPA | R A | R A | — | — | — | R (self) | R (self) | — | — | — |
| Belt verification | R A | R A | — | W (own level) | R | R (self) | R | — | — | — |
| Write-up grading | R A | R A | R | R | R | R (self) | R (self) | R | — | — |
| SHI leaderboard | R A | R A | R | R | R | R | R | R | — | R (public) |
| Kali VM (own) | A | A | — | — | W | — | — | — | — | — |
| Server shell / root | A | — | — | — | — | — | — | — | — | — |
| Newsletter send | A | A | W | — | — | — | — | R | — | R (archive) |
| Magazine repository | A | R | W | R | R | R | R | R | R | R |
| Audit log | R | R | — | — | — | — | — | R (summary) | — | — |
| Role assignment | A | W (except admin/owner) | — | — | — | — | — | — | — | — |

Complaints are readable only in de-identified form. Identities are sealed and released only on a written misconduct finding approved by the sponsor.

## 3. The twelve policies

1. **Least privilege** — default deny; a role grants the minimum.
2. **Separation of duties** — the person who verifies a record cannot be the person who benefits from it.
3. **Consent** — signed before any data enters SHI.
4. **Purpose limitation** — grades used only for weighting, never published individually.
5. **Retention** — enrolled + 12 months; alumni opt-in; complaints 24 months, then anonymised.
6. **Auditability** — every write to roles, grades, verification, or scores appends to an append-only log.
7. **Break-glass** — emergency access logged, expires in 24 hours, sponsor notified.
8. **Offboarding** — access revoked within 24 hours; device removed; VM destroyed.
9. **Partner access** — time-boxed 30 days, one resource, signed agreement, no personal data.
10. **No shadow IT** — no personal-data spreadsheets.
11. **Right to correction** — dispute, correction within 7 days, appeal to sponsor.
12. **Incident response** — freeze within one hour, sponsor within 24 hours, affected students within 72 hours, post-mortem within 14 days.

## 4. How enforcement is implemented

| System | Mechanism |
|---|---|
| Forum | Groups per role, category security, two-factor for owner/admin |
| Chat | Roles mirrored, channels gated, no personal data in channels |
| Mesh network | ACL tags, default deny, per-tag routes |
| Virtual machines | Pools per cohort, one VM per user, snapshots, session reset |
| Database | Row-level security; service key only with operations; no direct deletes |
| Newsletter | Segments by level, double opt-in, unsubscribe honoured |
| Repository | Branch protection on main, tagged releases, editor writes via pull request |
| Backups | Weekly encrypted dump, restore test monthly, two locations |

## 5. What is published, and what is not

Published: scores, ranks, levels, and verified artifacts. Never published: individual grades, CGPA values, matric numbers, contact details, complaint identities, or any record without verification.

Academic weight enters the index only as a band, never as a raw value.

## 6. Data protection

The dojo aligns with the Nigeria Data Protection Act 2023: consent, purpose limitation, data minimisation, retention, and security. Every student signs a one-page consent before any data enters the index, and can withdraw it.

Active records are kept while enrolled plus 12 months. Alumni records are kept only with opt-out-free consent — that is, only with opt-in. Complaints are retained 24 months and then anonymised.

## 7. Audit and correction

- Top 10 records are manually audited monthly by operations.
- One student red-teams the index each semester; findings patch the rules.
- Nightly reconciliation compares evidence counts with score inputs; a mismatch is flagged.
- Disputes run to correction within 7 days, with an appeal to the sponsor, and every decision is logged.

## 8. Incident response

A suspected breach triggers access freeze within one hour, sponsor notification within 24 hours, notification of affected students within 72 hours, and a post-mortem within 14 days. No admin action happens without an audit row.

## 9. Non-negotiables

- No personal data in chat channels.
- No admin action without an audit row.
- No score without evidence.
- No evidence verified by its owner.
- No publication of individual grades.
- No partner access without an agreement and an expiry date.

## 10. The ledger

| Ledger field | Value |
|---|---|
| Pull request file | `docs/src/content/docs/roster/compliance.md` |
| Evidence | Named system, mechanism, policy number |
| Reviewer team | `@standards-vetters` |
| Approvals | 2, and `OWNER` cannot audit their own actions |
| Recorded in | Audit log row: actor, action, target, before, after, time, reason |
| Badge unlocked | — |