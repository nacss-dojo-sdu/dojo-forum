# Wiki Log

> Append-only. Format: `## [YYYY-MM-DD] action | subject`

## [2026-12-21] create | Wiki initialized

- Domain: the NACSS Dojo project (standard, site, organisation, decisions).
- Structure: SCHEMA.md, index.md, log.md, raw/source-index.md, concepts/, entities/.
- Pages created: nacss-sdu-chapter, miracle-omokaro, resolute-raccoon, platforms,
  sdu-standard, four-paths, shi, medals, peer-review, coffee-fund, typing-gauntlet,
  feynman-check, tenure-2026-2027, protocol-instance-001, governance-policy-track,
  website, decisions, open-gaps, source-index.
- Ingested: planning folder `~/Income-Streams/` (all files scanned; doctrine extracted),
  `~/NACSS-SDU-Director-Thread.md`, repo README, repo site source.

## [2026-12-21] update | Skills stack installed

- Official: `llm-wiki`, `simple-english`, `one-three-one-rule`.
- Plugins: `clearing` (enabled), `tidy-up-your-thoughts` (enabled).
- Skills copied into `~/.hermes/profiles/creative/skills/`: `write-well`, `reader-first-prose`,
  `council-review`, `six-pager`, `adversarial-review`, `adversarial-peer-review`,
  `human-critical-thinking`.
- `avoid-ai-writing` already present.

## [2026-12-21] update | REA installed for Hermes

- Dry-run shown and approved; ran `npx rea-agents@latest setup --client hermes --yes`.
- Wrote MCP server `rea` to `~/.hermes/profiles/creative/config.yaml` (backup
  `config.yaml.rea.backup`); refreshed skill `reverse-engineer-anything`.
- Verified: `rea doctor --client hermes` healthy, registration aligned; `hermes mcp list` shows
  `rea` enabled. No decompiler provider installed (Hopper/Ghidra/IDA/JADX/Kuna all absent).

## [2026-12-21] update | About rewritten; Fortress browser in use

- `dojo/about.md` rewritten in plain, direct English (problem → solution → what next).
- Web reads go through the Fortress stealth browser (CDP on 127.0.0.1:9222).
- Anatomy already installed and used for the SHI gauge (verified by screenshot).

## [2026-12-21] update | Repo layout: docs/ is the site

- Moved `website/` → `docs/`; old prototype `docs/index.html` → `prototype/index.html`.
- Updated deploy workflow path, validate-data path, AGENTS.md, wiki refs.
- Build in `docs/` green (32 pages).

## [2026-12-21] update | Fonts wired

- Copied `More than grand` fonts to `docs/public/fonts/`.
- `docs/src/styles/custom.css`: Obviously (page titles / h2), Inter (body), MDIO (mono),
  BlackHatDruk (trailer card title in `TrailerBanner`).

## [2026-12-21] update | 3×3 matrix found

- Resolute Raccoon voice notes give the matrix: 3 qualities (hold-my-hand / technical / great
  pedagogy) × 3 eras (classic / modern / hybrid) = 9 resources per subject.
- Page: `wiki/concepts/resource-matrix.md`; open-gaps updated.

## [2026-12-21] update | Platform architecture researched

- Source: OWASP chapter policy, SIGPwny FAQ, Penn State MRM360, CTF-team guide.
- Page: wiki/concepts/platform-architecture.md (layers + 8 ideas to steal).
- Delegation provider (NVIDIA NIM) was down all session; research done directly.

## [2026-12-26] update | Roster + Handbook 4-layer, splash, mobile menu, achievements still

- `/roster` and `/handbook` got index pages; every page in both sections now carries the
  four layers (eyebrow + one-line command, metadata strip `.l2-strip`, numbered spec, ledger table
  with PR path, reviewer team, 2 approvals, badge). Nav and sidebar tiles point at the section roots.
- `dojo/support.md` became `support.mdx` and embeds `<CoffeeFund />`.
- Splash iframe now has `pointer-events: none` — it was swallowing the first ~2s of taps, which
  is why the mobile menu button looked dead. Starlight 0.43 mobile menu is a popover button
  (`button.sl-menu-button`), not `dojo-collapse` (that one is desktop-only).
- `splash.html`: heavier inked samurai (cloak mass, sode plates, shikoro, glowing eye slits, katana),
  hatch pattern, `feDisplacementMap` ink wobble, animated `feTurbulence` film grain; emblem 172px.
- `stageshow-achievements.png` re-filmed from `examples/dojo-achievements` (real dojo content:
  Genesis / Feynman / First Merge, Feynman card 3.5 / 5, 2 approvals, 0 issued). Both film flags
  fixed (no `data-target` on the Row; detail rows start at the name's edge via `.sc-detail-body`).
  Compact variant at 340px: `stageshow-achievements-mobile.png` via `<picture>`.
