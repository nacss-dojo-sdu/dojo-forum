---
title: Ubuntu Setup
description: Ubuntu 24.04 LTS as a daily driver — optional, backup-first, and built for low-end laptops.
---

Ubuntu 24.04 LTS is the recommended daily driver for the dojo. It is recommended, not forced: a machine that boots, backs up, and runs your labs is worth more than a preferred operating system that costs you data.

The rule that governs this page: **backup first, migrate second, never force.**

## Before you touch anything

1. Confirm you have a backup you have actually restored. A backup you have not tested is a hope, not a backup.
2. Free up at least 60 GB for a dual-boot partition. Less than that and the installer will squeeze you; you do not want to discover that halfway.
3. Check your firmware and drivers. If your machine has a recently released GPU or a niche wireless chip, note it before you start.
4. Know your current disk layout. If you are unsure, stop and read the [lab note](#if-you-are-not-sure) before partitioning.

<Aside type="warning">
Do not partition, resize, or overwrite a disk you have not backed up. Dual-boot mistakes are usually data mistakes, not OS mistakes.
</Aside>

## Path A — dual boot (recommended for most)

1. Back up your files to an external drive or a verified cloud location.
2. Create a Ubuntu 24.04 LTS USB with the official installer. Verify the download checksum if your instructor or the dojo provides one.
3. Boot the USB in live mode first. Confirm Wi-Fi, sound, screen, and trackpad work before installing.
4. Install alongside your existing system, not instead of it. Use the "install alongside" option only if the installer shows a clear split; otherwise partition manually with care.
5. Leave the existing boot manager intact. Keep the boot order you can reverse.
6. First boot: update the system, then reboot and confirm both operating systems still start.

## Path B — replace the OS (only with a clean, backed-up machine)

1. Verify the backup. Restore a sample file from it before you erase anything.
2. Wipe and install Ubuntu 24.04 LTS.
3. Reinstall your applications and restore your data from the backup, not from memory.
4. Keep your old disk untouched for a defined period if the machine is shared or the work is irreplaceable.

## Path C — use the lab (no install)

If your laptop is low-end, damaged, or shared, use the dojo lab or a lab machine. The standard is designed to work on low-end hardware: the browser and the terminal are the requirement, not a gaming GPU.

## Essential setup after install

- Update everything: `sudo apt update && sudo apt full-upgrade -y`.
- Enable the firewall: `sudo ufw enable`, then allow SSH only if you actually need remote access.
- Install the basics you will use: `git`, `curl`, `wget`, `build-essential`, `python3`, `python3-pip`, `vim` or `nano`.
- Set up SSH keys for any service that asks for them. Do not paste private keys into chat, forums, or pull requests.
- Install a password manager if you keep credentials on the machine. Do not keep them in a text file.
- Turn on automatic security updates where your machine supports it.

## Terminal habits worth having early

- `pwd` and `ls` before you move. `cd` with a path you have seen.
- `cp` and `mv` are not undo. Read the target before you run them.
- `man <command>` and `<command> --help` are faster than guessing.
- Chain with `&&` only when you want the second step to depend on the first.
- Keep a plain-text notes file per project. It is the cheapest documentation you will ever write.

## If you are not sure

Stop. Do not run a partition script from a forum post, a video, or an AI answer without understanding what it deletes. The dojo's Ubuntu clinics are backup-first for exactly this reason: the first step is always a restore test, then the install.

If your machine is underpowered for the browser-based labs, use the lab. If your machine is fine but the install is risky, book a clinic. If your machine is fine and you want to try, take Path A.

## What good looks like in a month

- You can update, install, and remove packages without asking.
- You have a backup routine you have executed at least once.
- You can open a terminal, navigate a filesystem, and run a git command without a tutorial open.
- You know which machine you are on before you run anything that deletes.