---
title: Platform Architecture
created: 2026-12-21
updated: 2026-12-21
type: concept
tags: [website, community]
sources: [web]
confidence: medium
---

# Platform Architecture

How the pieces fit. Researched 2026-12-21 from OWASP chapter policy, SIGPwny (UIUC), Penn State
MRM360, CTF-team guides.

## The layers

| Platform | Job | What lives there | What does NOT |
|---|---|---|---|
| Site (`docs/`) | Single source of truth, public record | rules, roadmap, handbook, leaderboard, showcase, briefs, events | logins, chat, user data |
| GitHub | Immutable ledger and review | PRs (rank, showcase), JSON data, code, issues | chat, announcements |
| Discord | Live workspace | help threads, #proof-of-work (webhook from merged PRs), roles, events | the official record |
| Newsletter (Director's Brief) | Monthly digest | one issue a month; archive mirrored on the site | conversations |
| Tally | Intake only | the join form; auto-email with the join-gate links | user data beyond the answers |
| WhatsApp | One-way funnel only | announcements + link to the site | rules, discussion, records |

Do not build: a custom forum login system, a custom chat, own SSO. When a forum is needed,
start with GitHub Discussions; only move to Discourse past ~20 active Cadets.

## Ideas worth stealing

1. **SIGPwny "Helpers" + subteams** (content, social, infrastructure). Leadership is fluid and
   roles are lateral, not a top-four council. https://sigpwny.com/faq/
2. **SIGPwny runs its own CTF** for new students (Fall CTF) and a summer CTF (UIUCTF); its
   own comp is the on-ramp. https://sigpwny.com/faq/
3. **OWASP student chapter rules:** ≥3 activities a year keep a chapter active; every event is
   posted on the site before it happens (discoverability). https://owasp.org/policy/chapters
4. **OWASP student chapter:** at least one student leader, one faculty leader; GitHub usernames
   given for admin access to the chapter repo. https://owasp.org/policy/chapters
5. **CTF team practice cadence:** weekly practice, rotate categories, a shared live tracking
   doc (challenge / who / status), Discord thread per challenge.
   https://securiumsolutions.com/how-to-build-a-ctf-team-and-win-your-first-competition/
6. **Interest-based teams + Discord role provisioning** (offense / defence / CTF) — Penn State
   MRM360 club system. https://github.com/CyberLions/mrm360
7. **Probation by writing** (OSIRIS Lab): a new member becomes full after one "write" for the
   lab — a challenge, a blog post, an email. https://studylib.net/doc/28791023/osiris-constitution-
8. **Write-up blog per CTF** — every competition ends in a public write-up (this is also our
   Writing signal).

Related: [[website]], [[protocol-instance-001]], [[peer-review]]
