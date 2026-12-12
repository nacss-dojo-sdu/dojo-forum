# NACSS Forem — Build Here, Deploy Separate VPS

Forem (DEV.to software) for NACSS Dojo SDU. Built/customized on Muse's computer, code in GitHub repo (user creates shell), deployed to a **separate 4GB+ VPS**. Not GitHub Pages (static only; Forem needs Rails/Postgres/Redis/Sidekiq live server). Not current Hermes VPS (1.8GB RAM, 630MB free, disk 80% full). Not Muse's computer as public host (~0.5GB RAM available, no public route).

## Layout
- `forem/` — forem/forem clone, whole tree, shallow (depth 1)
- `nacss/content/` — WELCOME (exact, = README stuff), ABOUT, ACTIVITIES (Carol removed), ROADMAP, RESOURCES
- `nacss/config/` — env + Kamal templates, placeholders only, **no secrets**
- `nacss/customization/` — branding, tags/rooms, gate, billboards, seed plan
- `COVERAGE.md` — coverage record

## Exact deploy steps (separate VPS)
1. User: create empty GitHub repo shell in nacss-dojo-sdu (e.g. `forum`), buy/choose 4GB+ VPS (Contabo Cloud VPS 4 €5.76/mo launch pick, or Oracle free staging) + domain. No signup/spend done by Muse.
2. Muse: push this tree to repo shell (approval tap), verify readback.
3. VPS: Ubuntu, Docker, SSH key only, firewall 22/80/443, domain DNS A record.
4. Fill secrets **on VPS only** from `nacss/config/env.example` (APP_DOMAIN, DATABASE_URL with pgvector 0.8+, REDIS_URL, SECRET_KEY_BASE, email SMTP, storage). Never chat/GitHub.
5. Kamal 2: `kamal setup` then `kamal deploy` using `nacss/config/deploy.yml.example` adapted (web + job/Sidekiq + Postgres pgvector/pgvector:pg16 + Redis accessories, SSL via Kamal proxy).
6. First admin: create owner account, close open registration (invite/approval gate), set branding from `nacss/customization/BRANDING.md`.
7. Seed: tags/rooms, welcome/about/activities/roadmap pages, trailer carousel + sponsor billboards (`nacss/customization/`).
8. Verify: login gate, deshi profile/badge, post/comment/reaction, billboard carousel, email, backups, restore test.
9. Launch: director address to 100L/200L, joint movie nights, CTFs.

## Blockers
- GitHub repo shell: user creates (connector cannot create org repos, 403).
- VPS + domain: user chooses/pays; Muse walks signup one step at a time.
- Secrets: user places on VPS env only.
- Local full run: RAM ~0.5GB available here — clone/audit/customize only, no local Forem boot claimed.
