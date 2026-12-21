---
title: Roadmap Overview
description: The compressed four-year path from Freshman to Vanguard, and the rules that gate every stage.
---

Four years of cybersecurity training, compressed into one route: four class levels, four paths, and a gate at every stage. The roadmap is a controlled document, not a suggestion list — this page is the map, and the stage pages are the terrain. v0.1.0 is the standard as it stands on 20 December 2026.

You do not have to guess what to learn next. Everyone starts at Pre-security, then follows their level. A stage ends when its artifacts exist and its gate is passed: no rank is given for attendance.

## The eight stages

Four class levels, each with a working rank, then the top tier. The class name is the year; the rank is the standing you hold inside the dojo.

| Stage | Class | Rank | Core question |
|---|---|---|---|
| 1 | Freshman | Cadet | Can I use a computer, an OS, and a network like an operator? |
| 2 | Sophomore | Agent | Can I find and test a web or system weakness with a reason? |
| 3 | Junior | Sentinel | Can I specialise in one domain deeply enough to be useful? |
| 4 | Senior | Warden | Can I do research, defend the vault, and raise the people below me? |
| — | Vanguard | Vanguard | Can I own the system and protect the standard? |

Progression is gated on evidence, not attendance. A stage is complete when its artifacts exist and its gate is passed.

## The four paths, mapped to the four levels

The curriculum runs as four paths. They map onto the four class levels with one rule: **each level requires the path before it at 100%, then the next path at 50%.**

| Path | What it covers | Served level | Requirement |
|---|---|---|---|
| Pre-security | The universal start: security vocabulary, how the field works, the first terminal and the first lab | Every new student, any level | 100% before anything else |
| Beginner | Computing fundamentals, operating systems, networks, first programming | 100L // Cadet | 50% after Pre-security |
| Intermediate | Web, scripting, lab work, first specialism | 200L // Agent | 100% |
| Advanced | Specialisation depth, research, capstone | 300L // Sentinel and 400L // Warden | 100% |

How the rule lands on each level:

1. **Every new student starts at Pre-security** — whether 100L or a self-learner — and completes it 100%. No exceptions, no skipping to the tools.
2. **100L // Cadet** = Pre-security 100% + Beginner 50%.
3. **200L // Agent** = Beginner 100% + Intermediate 50%.
4. **300L // Sentinel** = Intermediate 100% + Advanced 50%.
5. **400L // Warden** = Advanced 100%.

**Public writing is a gate.** Every rank progression requires at least one public artifact: a CTF or lab write-up, a Feynman explanation of a security concept, or a 500-word reflection on what was learned and what broke. The artifact is linked from the promotion pull request.

## What each stage is for

**Freshman // Cadet.** The foundation sequence: pre-security basics, computing fundamentals from first principles, operating systems, and networks. The order matters — networking and Linux run together, and no student touches a live web vulnerability before the OS underneath it is understood. Three things run alongside all year: **Math Wars** (maths for technology and security only — number theory, probability, logic, graphs; no unnecessary maths), **mental models and critical thinking**, and the **learning journal** (daily four lines, one weekly review). Typical sources: a pre-security track, a networking fundamentals course, a Linux fundamentals course, a first programming language, and an intro-to-cybersecurity course.

**Sophomore // Agent.** The transition from foundations to practice. Networking first, Linux in parallel, one scripting language, then low-level material saved for later in the year rather than upfront. The point is to move from "uses tools" to "understands the machine the tools act on", and to start working in a lab environment rather than only reading about one.

**Junior // Sentinel.** Specialisation. Binary, web, forensics, and AI security are the named directions; a Sentinel picks a domain and goes deep enough to be useful to a team. Depth is measured by artifacts: a write-up, a solved set, a tool, or a report. A parallel [Governance & Policy track](/dojo-forum/roadmap/05-governance-policy/) runs beside the technical tracks for members who own policy, licensing, documentation, and operations instead of exploitation.

**Senior // Warden.** Research, defending the vault, and mentoring down. A Warden produces work the directorate can keep, and is accountable for the people and systems around them.

**Vanguard.** The top 1%: merge rights, system ownership, and guardianship of the standard. It is a role with responsibility, not a popularity contest, and it is audited like any other privileged access.

## How progression is enforced

1. **Evidence.** Every claim of skill needs an artifact: lab completion, belt, write-up, certificate, repository, or recording. No artifact, no credit.
2. **Verification.** Someone other than the owner verifies. A database constraint blocks self-verification, and the audit log records every role, grade, verification, and score write.
3. **Promotion gate.** Squad, officer, and mentor roles additionally require a Feynman check: explain a tiered list of cybersecurity terms in plain language to a peer, recorded. Tiers scale with level, and the pass standard is a rubric average, not a single impression.
4. **Review.** Unmanaged peer review runs through pull requests. The workflow enforces it — branch protection, required reviews, and a record of who reviewed what — rather than a moderator deciding case by case.
5. **Appeal.** A student can dispute a record; correction runs on a short clock, with an appeal to the sponsor.

## The SDU Hacker Index

Activity is scored on a 0–100 index from six weighted signals:

| Signal | Weight |
|---|---|
| Hacking | 40% |
| Writing | 20% |
| Building | 15% |
| Reading | 10% |
| Contribution | 10% |
| Consistency | 5% |

The weights are public so the scoreboard can be argued with. Anti-gaming controls are part of the score, not an add-on: one account per matric number, verified evidence, diminishing returns on repeated activity, a weekly cap, decay on activity points, a manual audit of the top 10 every month, and a red-team trial once a semester.

## Operating constraints the standard is built around

- **One person, under five hours a week** at the start. That is the binding constraint: three deputies are recruited in the first 21 days, and if they are not, scope collapses to one flagship rather than pretending otherwise.
- **600 students**, 150 per level, 100L to 400L. The 100L cohort starts first.
- **Cash-gated spending.** No recurring subscription starts before cash is in hand; free tiers carry the first 90 days.
- **Nigeria-first.** Power, bandwidth, and cash are design inputs. The stack assumes a single affordable VPS, free tiers where they exist, and offline-first materials.

## Decision gates

| Gate | Pass condition | If it fails |
|---|---|---|
| Foundation | Charter signed and three deputies recruited | Scope cuts to one flagship |
| First event | Attendance, survey response, and both platforms live | Repeat the event |
| Typing baseline | 120 of 150 first-week tests | Fix access before blaming motivation |
| Belt cohort | 90 verified belts | Reduce the target and re-run next semester |
| First hackesport | 60+ participants, zero integrity incidents | Post-mortem, re-run later |

## What v0.1.0 does not cover

The 3×3 resource curation matrix is still being specified and will be published with the changelog when its axes are confirmed. Medal criteria are published in the handbook as a v0.1.0 criteria set; medal artwork awaits the Director's sign-off.

Use this page to orient. Use the stage pages to plan. Use the handbook to know the rules.
## The Cadet Mandate — Phase 0

Every 100L student begins as a Cadet and passes the Cadet Mandate before the roadmap starts:

- **The mindset shift** — from passing exams to building legacy. The syllabus is the floor, not the ceiling.
- **The mandatory accounts**, in tiers. Tier A (required before the invite): GitHub with the NACSS badge on your profile README, Hacker News, TryHackMe, pwn.college. Tier B: the forum and X. Tier C (created only): Bugcrowd, Intigriti and HackerOne — live when the Shugyō reaches vulnerability work.
- **The OS mandate** — Ubuntu Linux installed as your primary OS. Learn the terminal.
- **The Typing Gauntlet** — 60 WPM at 95% accuracy on real code. Fail it, and you do not pass Cadet training.
- **The technical foundation** — TryHackMe Pre-Security, pwn.college Linux Luminarium (Dojos 1 & 2), OverTheWire Bandit levels 0–15, and at least 5 beginner picoCTF challenges solved.
- **The Feynman Rule** — 100 core cybersecurity terms, each explained as if teaching a ten-year-old. The list is in the Okite.
- **Soft skills and tools** — basic Excel, Canva and CapCut, and your TryHackMe walkthrough presented on the forum.

Pass the Mandate, and a Cadet becomes an **Agent**.

## The belt ladder

| Belt | Level | Earned from |
|---|---|---|
| White | 100L | pwn.college Dojos 1 & 2, Linux command line, file systems, basic networking |
| Orange | 200L | The first 200L belt on the ladder |
| Yellow | 200L | pwn.college Dojos 3 & 4 — memory, assembly, how programs execute |
| Green | 300L | pwn.college Dojos 5 & 6 — binary exploitation, buffer overflows, reverse engineering |
| Blue | 400L | The highest belt earnable on pwn.college today |
| Purple, Brown, Red, Black | — | To come; Black is the Grandmasters' belt |

The **Typing Gauntlet** climbs on the same ladder: Initiate (30 WPM, 90%), Operator (60 WPM, 95%), Phantom (80+ WPM, 98%+).

## The rewards

The road pays those who walk it. The **In-Fatigable Badge** names the indefatigable best a contributor — an architect of the system itself. The **VC Recommendation** goes to the Overall Balanced Student. **Industry flights** carry the top students to conferences and company headquarters, pitched to partners who get first access to the talent. Belts are worn — physical lanyards and wristbands. And every contributor's access to the server and the AI never expires.
