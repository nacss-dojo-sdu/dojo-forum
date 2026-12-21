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
