---
title: Sophomore // Agent
description: Year two — networking first, Linux in parallel, one scripting language, then a lab.
---

Year two turns study into practice. You move from reading about the web to testing it, from watching a terminal to running one — and you start producing work a reviewer can check.
Stage 2 of the compressed roadmap. The Agent stage moves from foundations to practice: the goal is to understand the machine the tools act on, and to start working in a lab rather than only reading about one.

## What this stage is for

To turn "I have studied" into "I have tested, and I can explain why". Networking leads, because you cannot defend or attack what you cannot trace. Linux runs in parallel, because the terminal is where the work happens.

A hard rule carries over from stage one: no live web vulnerability work until the operating-system layer under it is understood. By now it should be.

## Prerequisites

- `MEMBER` role, or the equivalent verified standing.
- Completion of the Freshman sequence, or a documented exemption by the belt officer.
- A lab environment: your own machine with a virtual environment, or a lab machine.

**Path gate:** Beginner 100% + Intermediate 50%.

## Sequence

### 1. Networking (first and always)

TCP/IP, DNS, and HTTP are the core. Use a structured introduction, then drill subnetting, then read primary sources (RFCs via the datatracker) when you want the original text.

The practical target is traceability: given a request, you can say which layer it is on and what could go wrong at each one.

### 2. Linux (concurrent)

Keep the terminal daily. Permissions, processes, services, logs, and package management. If you use a daily-driver Linux, that is the practice environment; if you do not, use a VM or the lab.

### 3. One scripting language (Python)

Python for the 90% of scripting, automation, and tooling work. Learn enough to read and write a script that does one thing reliably: parse, check, report. Do not learn ten languages at this stage.

### 4. Low-level material (later in the year, not upfront)

C and assembly are saved for later in the year or for the next stage. They are harder and make more sense once Python and Linux are comfortable. If you jump early, you will memorise syntax without understanding memory.

### 5. The web and security basics

- PortSwigger's Web Security Academy for structured web material.
- MDN and web.dev for how the web is actually built.
- OWASP for the standard list of web risks.
- Burp Suite as the tool you learn alongside the material.

Tools are learned with the material, not before it. A scanner you cannot explain is a liability.

### 6. Lab environment

Set up a testing environment that is not your only machine: a virtual machine or a lab account. The working pattern is a "forge" for study and a "testing ground" for practice, keeping the machine that holds your data separate from the machine you experiment on.

## Evidence

- Networking: a lab or drill record you can point to.
- Linux: a command-line task completed in a recorded session.
- Scripting: a small tool or script that runs and is documented.
- Web: a guided lab completion, or a write-up of a controlled exercise.
- Environment: a note on how your lab is isolated and restored.

## The stage gate

The stage is complete when its artifacts exist and the belt officer or reviewer confirms them. There is no single pass mark for the whole stage; each artifact is verified under the standard rules, and the top of the index is audited monthly.

Promotion to the next stage, or to a squad or officer role, additionally requires the Feynman check: explain a tiered list of terms in plain language to a peer, recorded, with two reviewers and a pass average of at least 3.5.

## What good looks like by the end

- You can trace a request from browser to server and back.
- You can write a short script that automates a repetitive check.
- You have completed guided web labs and can explain the mechanism, not just the result.
- You have a lab you can rebuild after deleting it.
- You can explain one attack and one defence for it, in plain language.

## Common failure modes

- **Tool first, concept later.** You will produce results you cannot reproduce or defend.
- **Learning ten languages.** One script, used, beats five half-learned.
- **No isolated lab.** Experimenting on your only machine is how a lab exercise becomes a restore exercise.
- **Reading only.** The stage is measured by artifacts; Reading is an input, not the output.