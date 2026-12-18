# Decisions (ADR log)

Newest first. Each entry records what was chosen, what was rejected, and why — so the
next administration does not re-litigate it.

## 2026-12-17 — Frontend/auth fork: Option C

**Status:** proposed — awaiting approval (implemented as the Stage 0 default).

Option C: GitHub Pages serves the public read-only pages; the Worker serves the
interactive app on its own origin with an HttpOnly cookie + CSRF double-submit.

Rejected: Option A (Pages app + cross-site Worker API, Bearer in localStorage — no
control over `*.github.io` security headers, most XSS-visible token location, iOS
third-party-cookie risk) and Option B (Worker serves everything — loses the
graceful-degradation property and contradicts the decided split).

## 2026-12-17 — Terms lexicon: visibility field

The lexicon (`data/terms.json`) is the one file allowed to name internal terms. Each
entry carries `visibility: public|internal`. The banned-term test scans every other
public-facing file. Rule from Miracle: "terms.json visibility public/internal;
banned-term scan exempts lexicon, fails internal terms anywhere public."

`Tetsu` is internal. `Sanbō` = Muse strategist, `Daiku` = Delta master builder,
`Hayabusa` = Hermes mobile (named 2026-12-16).

## 2026-12-17 — No VPS, no Forem, no paid hosting

Rejected legacy: Forem + Kamal on a 4 GB VPS (this repo's `COVERAGE.md`,
`FOREM-UPSTREAM.md`, `nacss/config/deploy.yml.example`). Approved direction:
Cloudflare Worker + D1, free-only. Discord is social/events, never storage.

## 2026-12-17 — Activity is pull-on-navigate

Polling every 15s = 5,760 requests/user/day = 1.7M at 300 students against
a 100,000/day free limit. Activity reads on the request already being made.
Durable Objects/WebSockets are a later upgrade, **unverified for the free tier**.

## 2026-12-17 — Three ledgers, never summed

Forum reputation (helpfulness), belts/badges (demonstrated capability), SHI
credibility (normalised external standing). Joined on the profile, never blended
into one rank. Belts never grant moderation power.

## 2026-12-17 — SHI weights are proposed, not ratified

`data/formula/leaderboard-v0.json` carries `proposed: true`. The 40/20/15/10/10/5
weights are the Turn 205 proposal and await Miracle's ruling; the leaderboard must
label provisional boards as provisional until then.

## 2026-12-17 — Simulated vault only (Turn 209 safety redesign)

No real funds, accounts or credentials as a target, ever. This is settled. Full
Turn 209 approval is still pending; Turn 210 is not taken.
