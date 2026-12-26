# Πισίνα Προκάτ Ελλάδα (Pisina Prokat Greece): second Spartakos pools site

> **2026-12-26: this site is merged into spartakos-pisina.com.** `worker.js` now answers every request with a
> permanent 301 to the closest page of the main site (map in `TARGET`). The owner chose one strong site
> instead of several similar ones. The old pages are kept in `site/` and `src/`; to bring the site back,
> restore the previous `worker.js` from git history.


Live: https://spartak.unknwn-creation.workers.dev/ (Cloudflare Worker `spartak`).
Every push to `main` deploys through Cloudflare Workers Builds (`npx wrangler deploy`, see `wrangler.jsonc`).

## Layout

- `src/build.py`: static site generator. Run `python3 src/build.py` (needs Pillow); it rewrites `site/`.
- `src/parts.py`: header, footer, quote form, calculator, schema, contact details, `DOMAIN`.
- `src/el_main.py`, `src/el_build.py`, `src/el_more.py`: Greek pages. `src/en_pages.py`: English pages (`/en/`).
- `src/photos/`: source photos (owner's own, same set as spartakos-pisina.com, renamed). The build makes WebP 480/960/1600 and a 1200×630 og image in `site/img/`.
- `src/static/`: CSS, JS, icons.
- `site/`: built output, committed, served as static assets.
- `worker.js`: serves `site/` and handles `POST /api/lead` (quote form). Leads are emailed to pisina.gr@gmail.com
  from form@spartakos-pisina.com through Cloudflare Email Routing of the spartakos-pisina.com zone (same as site 1).

## Specialisation (owner decision 2026-11-03)

Each Spartakos pool site owns its own topics so they do not compete for the same searches. This site owns
**the Greek islands and regions outside Attica** (Cyclades, Dodecanese/Crete, Ionian, North Aegean, Thessaly/Macedonia,
Peloponnese/Sterea) and island logistics (ferry, water, meltemi). Do not add Attica area pages, small/mini pool pages,
liner-renovation pages or villa/holiday-rental pages here: other sites own those. Removed pages 301 in `worker.js` (MOVED).

## Content rules (owner)

Prefab pools only, never concrete pools. No prices, only "price on request". Light theme. Texts must not repeat
spartakos-pisina.com: write new wording for every page. Commit `src/` and `site/` together.

Builds: push to `main` starts Cloudflare Workers Builds through the Cloudflare GitHub app. If a push gets no "Workers Builds" check on GitHub, the app link is broken (happened 2026-12-04, reconnected 2026-12-06): GitHub → Settings → Applications → Cloudflare Workers and Pages.
