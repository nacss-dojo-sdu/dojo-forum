# Admin and handover

This file is written so the next administration can run the forum without the
founder. It is a skeleton at Stage 0: the sections that need a live deployment are
marked, not invented.

## Ownership

**BLOCKED — awaiting account decision.**

Before any deploy, the Cloudflare account must belong to NACSS (the association), not
to a personal account, and must have at least two admins. Same for the GitHub
organisation: `nacss-dojo-sdu`, with at least two owners. This is what makes the
forum outlive one tenure.

## No VPS, no paid hosting

If a future admin is offered a server, decline and read `docs/DECISIONS.md` first.
The whole system is free-tier: GitHub (code, Pages) and Cloudflare (Worker, D1).

## Deploy

Not yet run. Once the account gate is satisfied:

```bash
npx wrangler d1 create nacss-forum          # once; copy the database_id
npx wrangler d1 execute nacss-forum --file schema/0001_init.sql --remote
npx wrangler deploy
```

The `wrangler.toml` D1 block is commented out on purpose. Uncomment it only after the
database exists and its id is pasted in.

## Rollback

`npx wrangler rollback` returns the Worker to its previous version. D1 has Time
Travel; on the free plan the window is 7 days.

## Backup

A scheduled export committed to the repo is the plan. It keeps the database from
existing only inside one vendor's account. Not implemented at Stage 0.

## The five things that will actually break

1. **A content edit fails loudly.** `data/*.json` is validated by `npm test`; a
   missing key names the file and the key. Fix the data, not the code.
2. **The free request budget is exhausted.** That means polling was added. Activity
   is pull-on-navigate; do not add a timer.
3. **A page takes more than one `db.batch()`.** `src/db.js` throws on purpose. Fold
   the statements into one batch.
4. **Login stops working on a phone.** Check the cookie attributes; Option C means
   one origin holds every credential.
5. **An internal term leaked into a public page.** `npm test` fails on it. The lexicon
   (`data/terms.json`) is the only file allowed to name internal terms.

## Password reset without email

No free transactional email path has been verified. Default: a moderator issues a
single-use reset code, delivered in person or over Discord DM, and it is written to
the audit log. If an email provider is later approved, the flow swaps in.

## Handover test

Not yet possible. When the system is live, a second person must deploy and restore
from this document alone, on the org account, with the founder not touching the
keyboard. If that fails, the forum does not outlive the tenure.
