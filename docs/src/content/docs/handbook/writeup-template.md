---
title: Write-up template
description: The seven-part structure every published write-up follows — from metadata header to reviewer sign-off.
---

Every write-up on the site uses these seven sections, in this order. No section is optional.

## 1. Metadata header

- **Title**
- **Format:** `REPORT` · `WRITE-UP` · `CHEAT SHEET` · `DEBRIEF`
- **Date:** ISO, WAT (e.g. `2027-01-04`)
- **Author:** name, `@handle`, level (`Freshman // Cadet` … `Senior // Warden`)
- **CSEC2017 domain** and target lab / CVE
- **Rubric score:** `/100` from the writing rubric

## 2. Plain-glass summary (Feynman layer)

Three sentences a non-technical reader can follow. No jargon left unexplained.

## 3. Scope and lab environment

OS, kernel and tool versions, target URL or binary hash, and an explicit note that the work was done in a sandbox.

## 4. Mechanism and root cause

Why the flaw, protocol behaviour or defence works — at the byte, packet or logic level.

## 5. Reproduction steps

Numbered commands with trimmed terminal output showing the exact path from baseline to proof.

## 6. Remediation and detection

The concrete patch or config fix, plus one log line, packet filter or detection rule that catches it.

## 7. References and reviewer sign-off

Primary docs (RFC, OWASP, man pages, course pages) and the two GitHub handles that approved the pull request.
