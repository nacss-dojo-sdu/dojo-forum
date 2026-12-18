# Architecture — NACSS Dojo Forum

Stage 0: contracts and scaffolding. No deploy, no database, no auth.

## Hosting, and who holds what

| Layer | Holds | Never holds |
|---|---|---|
| GitHub | code, issues, PRs, releases, repo presentation | student data |
| GitHub Pages | public read-only pages, build-time rendered; the WELCOME/ABOUT/ACTIVITIES/ROADMAP/RESOURCES content | credentials, any auth surface |
| Cloudflare Worker | API **and** the interactive app on one origin | private keys, student passwords |
| D1 | profiles, matric hashes, posts, votes, ledgers, roadmap, registry, CV | internal material (see below) |
| Discord | social, events, voice, mirror of standing | storage; never required to read public proof |

No VPS. No Forem. No paid hosting. Forem/Kamal/Postgres/Redis files in this repo are
rejected legacy and are not the direction.

## Frontend/auth fork — Option C (approved 2026-12-17)

- **GitHub Pages** serves the public, no-login pages. They are rendered at build time
  from the same data, so a student can read the path, questions and profiles when the
  API is down, on a bad connection, or without ever logging in.
- **Cloudflare Worker** serves the interactive app on its own origin. Auth uses an
  HttpOnly, Secure, SameSite=Lax cookie plus a CSRF double-submit token.
- One shared `public/styles.css` and shared template partials, so the two targets
  look like one product.

**Why not "Pages hosts the app and calls the Worker cross-site":** `*.github.io`
puts the token in the most XSS-visible place, gives no control over security headers,
and runs into third-party-cookie behaviour on iOS Safari. The cost of Option C is two
build targets — paid for by keeping every credential on one origin.

## Read path

One `db.batch()` per request. Cloudflare's free tier allows 50 queries per Worker
invocation and a batch counts as one, so a page that needs several statements stays
inside budget. `src/db.js` enforces this: a second `oneBatch()` on the same D1 object
throws.

Pull-on-navigate, not polling. Polling every 15s costs 5,760 requests per user per
day — 1.7M against a 100,000/day limit. The activity ticker reads on the request the
page was already making.

## Data model

39 tables, `schema/0001_init.sql`: identity, account registry, content, standing,
path, leaderboard, community, safety, CV. Validated locally with `node:sqlite`; **not
applied to any D1 database**.

Three standing ledgers, never summed: forum reputation, belts/badges, SHI credibility.
They meet on the profile and nowhere else.

## Privacy boundary

`users` (login/role) and `profiles` (public display) are separate tables, so a public
query cannot return a private field. The matric number is stored hashed; only the
derived level is public.

**Internal material never enters this database.** No Tetsu table, no hidden-post flag,
no private column: the forum has one public surface, and what protects internal
material is that it was never put here.
