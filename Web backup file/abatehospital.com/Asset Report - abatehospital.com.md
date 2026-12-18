# Asset download report — abatehospital.com

Generated: 2026-12-18 · source: `pages/` (146 HTML files, backed up earlier the same day)

## Totals

| metric | value |
|---|---|
| HTML pages scanned | 146 (sitemap urls: 147) |
| unique raw URLs referenced | 661 |
| mapped downloadable assets | 351 |
| skipped (non-asset / external / embeds / APIs) | 295 — mostly external *links* (en.wikipedia.org ×29, ncbi.nlm.nih.gov, aao.org, eyewiki.org, facebook.com …) which are navigation links, not assets |

## What was downloaded

| scope | files | notes |
|---|---|---|
| `vendor/cdnjs.cloudflare.com/` | 6 | bootstrap 5.1.3 (css+js), jquery 3.7.1, OwlCarousel2 2.3.4 (css+js), lazysizes 5.3.2 — 468 KB |
| `vendor/unpkg.com/` | 1 | default-passive-events@2.0.0 |
| `abatehospital.com/<path>` (css/js/images: 6 css, 2 js, 333 images) | **0 of 341** | see failure note below |

## Failure note — same-domain assets unreachable during fetch window

During the fetch window on 2026-12-18 (~09:39–10:00 UTC), TCP connections to the abatehospital.com hosting IPs (77.37.48.69, 179.61.189.52 — Hostinger ranges per DOMAIN-SETUP.md) never completed the handshake (`SYN-SENT` stalls) for same-domain asset paths, while CDN hosts answered normally. Every attempt timed out at 20 s; after ~25 min the fetch was stopped and the misses recorded here rather than hammering the server.

Consequences:

- The **146 page files themselves were already fully backed up** (HTTP 200, verified on disk at backup time), so the text and code of the site are complete in this repo.
- The shared front-end libraries the pages load (bootstrap/jquery/owl/lazysizes) are saved under `vendor/`.
- The 341 same-domain css/js/images (mostly photos) remain referenced inside the HTML by their **original live URLs** and will load whenever abatehospital.com is reachable — consistent with the vault's backup design (original code kept unmodified).

Re-run to retry later: `python3 /home/z/my-project/scripts/fetch_assets_abatehospital.py --download`
