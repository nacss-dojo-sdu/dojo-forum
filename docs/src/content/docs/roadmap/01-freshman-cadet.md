---
title: Freshman // Cadet
description: Year one — pre-security, computing fundamentals, operating systems, and networks.
---

Year one exists for one reason: to make the machine legible. You will learn how a computer computes, how an operating system holds it together, and how a packet moves — then prove each part with a task you can point to. Everything after Cadet assumes this layer is understood, not memorised.
Stage 1 of the compressed roadmap. The Cadet stage is mandatory for the 100L cohort and starts with the first typing baseline.

## What this stage is for

To make the machine legible: how a computer computes, how an operating system manages resources, and how a network moves a packet. Everything later — web testing, binaries, forensics — assumes this layer is understood rather than memorised.

A hard rule applies for the whole stage: **no live web vulnerability work until the operating-system layer is understood.** The 100L cohort does not touch a web vulnerability before it understands how the kernel works.

## Prerequisites

- An enrolled 100L cybersecurity student with a verified `MEMBER` role.
- A laptop that can run a browser and a terminal, or access to a lab machine.
- A backup you have tested. If you are installing Ubuntu, follow the [setup page](/dojo-forum/onboarding/03-ubuntu-setup/) and do not skip the restore test.

**Path gate:** Pre-security 100% + Beginner 50%.

## Sequence

The stage runs as a linear sequence with one deliberate concurrency: networking and operating systems run alongside each other.

### 1. Pre-security

A short introductory track that establishes vocabulary: what security is, what an attacker does, what a defender does, and why authorization matters. Complete the introductory module before the fundamentals sequence.

### 2. Computing fundamentals from first principles

In order:

1. Introduction to Cybersecurity (a structured introductory course).
2. Introduction to Cybersecurity (the practical pwn.college entry point).
3. CS50's Introduction to Cybersecurity (Harvard).
4. CS50's Introduction to Computer Science (Harvard).
5. Nand2Tetris (build a computer from logic gates).
6. MIT OpenCourseWare 6.004, Computation Structures.
7. Introduction to Git and GitHub (not compulsory, but do it before your first pull request).

The point of this block is that "program" and "computer" get defined, not assumed.

### 3. Operating systems

- Linux Foundation LFS101x.
- NDG Linux Unhatched via Cisco Networking Academy.
- linux-luminarium (pwn.college).
- Linux From Scratch, for the curious, after the first course.
- A general Linux reference site for daily lookup.

Learn the terminal as a working environment, not a maze: files, permissions, processes, packages, and logs. If you move your daily work to Linux, do it after your first backup and your first successful build.

### 4. Networks

- Introduction to Networking (Cisco Networking Academy).
- Subnetting practice, drilled until it is automatic.
- Professor Messer's networking material for explanation.
- The IETF datatracker and RFCs for primary sources, when you want the original text.

Networking comes first in the job market and first in the dependency chain: you cannot test or defend what you cannot trace.

### 5. Maths for technology and security — Math Wars

The rule is blunt: **we do not do unnecessary maths.** No calculus for its own sake, no pure-maths proof culture. Only the maths the work actually uses.

The working list:

- **Number theory and modular arithmetic** — RSA, Diffie-Hellman, hashes, finite fields.
- **Discrete probability and counting** — the birthday problem, guess rates, why 32 bits is not enough.
- **Boolean logic and set theory** — gates, conditions, access control.
- **Linear algebra** — data, machine learning, and where matrix mistakes become attack surface.
- **Graphs** — networks, reachability, attack paths.
- **Basic statistics** — base rates, false positives, how to read a scan result.

Why the rest is left out: a topic earns its place only if it shows up in a lab, an attack, a defence, or a cryptographic argument.

**Math Wars** is the monthly competition that makes it stick: Project Euler problems, CryptoHack challenges, and crypto CTFs. It is scored and kept on the record like everything else.

### 6. Mental models and critical thinking

The thinking layer runs through the whole year, not as a separate subject. The working set:

- First principles — what is actually true here?
- Inversion — how would this fail?
- Second-order thinking — and then what?
- Base rates — what normally happens to people who try this?
- Chesterton's fence — why is this rule here before you remove it?
- Map is not the territory — the diagram is not the machine.

Practice: one written model per week applied to something that happened in the lab. Say what you believed, what you observed, and what you will change. "What would have to be true?" is the question you ask before arguing.

Free reading: Farnam Street's *Mental Models* and Gabriel Weinberg's *Mental Models I Find Repeatedly Useful*. These are starting lists, not doctrine.

### 7. The learning journal

Write it daily. Five minutes, four lines:

1. What I did.
2. What broke.
3. What I learned.
4. What I will try next.

One review entry each week: what I planned, what happened, what I will change. A journal that only records wins is a diary; this one records the failures that produced the learning. Entries are part of the evidence: an officer must be able to read one and understand what you actually did.

The assigned free course: Open University OpenLearn's *Succeed with learning* — the learning journal and reflective-writing sections are free and are the academic standard we follow (https://www.open.edu/openlearn/mod/oucontent/view.php?id=19241&section=1.3). For a gentler six-day introduction to journalling itself, Insight Timer's *Introduction to Journaling* is free (https://insighttimer.com/meditation-courses/introduction-to-journaling).

### Optional: programming

Python is the practical scripting language for the rest of the standard. C and assembly are saved for later in the journey; they make more sense once Python and Linux are comfortable.

## Evidence

Each block produces at least one artifact:

- Pre-security: completion record.
- Fundamentals: a project or exercise set you can point to.
- Operating systems: a lab completion list from pwn.college or an equivalent.
- Networks: a subnetting or lab record.
- Math Wars: solved problems and a writeup of at least one.
- Journal: the log itself, and one weekly review an officer can read.

Nothing here is credited on self-report alone. A record needs a URL, a screenshot, or an officer's sign-off, and someone other than you verifies it.

## The two stage gates

**Typing baseline.** The dojo starts with a four-week typing gauntlet: 20 minutes a day on real code and shell symbols, not prose. Ranks are Initiate at 30 wpm with 90% accuracy, Operator at 60 wpm with 95%, and Phantom at 80+ wpm with 98%. Two proctored tests, at week 1 and week 4, with a screenshot and an invigilator's sign-off. The gate for the stage is 120 of 150 first-week tests. If that number is missed, the response is to fix access — device or lab — before blaming motivation.

**White belt.** The pwn.college cohort covers Dojo modules 1–2: Linux and an introduction to memory and assembly. One belt officer per level runs a weekly 90-minute lab. The stage gate is 90 verified white belts by week 12. If that number is missed, the target drops to 60 and the cohort re-runs next semester.

## What good looks like by the end

- You can move around a Linux filesystem without a tutorial open.
- You can explain what an IP address, a port, and a DNS lookup are, in plain language.
- You have completed the first typing test and know your rank.
- You have at least one artifact a reviewer can inspect.
- You know where your data lives and how you would recover it.

## Common failure modes

- **Skipping the fundamentals because the tools look exciting.** The tools will still be there; the foundations will not.
- **Treating the typing gauntlet as a side task.** It is the first measured signal and the first confidence check.
- **No backup before an OS change.** This is the one failure that costs more than the stage is worth.
- **Studying only from video.** Videos create recognition, not recall. Write the summary in your own words and check it against the source.