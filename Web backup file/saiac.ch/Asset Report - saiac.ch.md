---
title: Asset Report - saiac.ch
tags:
  - saia
  - asset-report
  - backup
created: 2026-12-18
updated: 2026-12-18
---

# Asset Report — saiac.ch

Honest asset inventory. **Zero assets (0 CSS, 0 JS, 0 images, 0 fonts) could be downloaded from saiac.ch**: the SiteGround CAPTCHA gate returns HTTP 202 `sg-captcha: challenge` on every URL, including `/robots.txt`, `/sitemap.xml` and `/feed`, so there is no HTML page to parse for asset references and no reachable asset path. No bypass was attempted. Evidence: `access-evidence/` (challenge bodies + response headers, captured 2026-12-18 10:47 UTC).

## Download totals

| metric | value |
|---|---|
| HTML pages retrieved | 0 |
| asset URLs discovered from live HTML | 0 (no HTML retrievable to parse) |
| assets downloaded | 0 |
| total bytes downloaded | 0 |
| challenge pages saved as evidence | 4 (`challenge-home.html`, `challenge-robots.txt`, `challenge-sitemap.xml`, `challenge-feed.txt`) |

## Asset types the site must have (with evidence source)

No asset URL below is verified — these are the asset *types* a WordPress/WooCommerce site with these pages must serve, and where the evidence that they exist comes from (search-index snippets and the WordPress platform fingerprints, both dated 2026-12-18).

| asset type | why it must exist | evidence source |
|---|---|---|
| WordPress theme CSS + JS (incl. responsive/menu scripts) | Site is WordPress; every page loads a theme | platform fingerprint: `/feed`, `/robots.txt`, title patterns in search snippets |
| WooCommerce plugin CSS/JS + cart/account scripts | `/shop` sells priced products; `/account` exists | search snippet of `/shop` ("Shop - SAIA", GBP prices £3,200 / £3,000 / £9 / £9.50) and `/account` |
| Theme/plugin stylesheet & script handles (`wp-content/…` or optimised bundles) | Standard WordPress asset delivery | platform fingerprint (WordPress) |
| Product images (Course 1, Graduate of Higher Secondary, Keychains, Wood postcard) | WooCommerce products always carry a featured image | search snippet of `/shop` product list |
| Theme portfolio images (e.g. `portfolio-course-5` and sibling portfolio thumbnails) | `/portfolio/about-soft-skills` and `/portfolio/up-your-skill` exist; portfolio items render featured images | search snippets of the two `/portfolio/…` pages (incl. tag list Startup Team / Presentations / Zoom / Home Work / Courses) |
| Event images / The Events Calendar assets (plugin CSS/JS, event cards) | `/events` = "Events Archive - SAIA" with demo entries | search snippet of `/events` (The Events Calendar archive title + demo entries) |
| Blog post images (3D-printed corneas post; colour-changing contact-lenses post) | Featured images on indexed posts | search snippets of `/blog` posts, Dec 2018 / Jan 2019 |
| Logo / header & footer branding graphics | Branded header + footer on all pages | search snippets showing footer links + contact block on multiple pages |
| Programme-page imagery (Doctor of Optometry, BEM, BSM) | Programme pages with marketing content | search snippets of `/doctor-of-optometry`, `/bem`, `/bsm` |
| RSS feed XML (`/feed`) | WordPress core feed endpoint | endpoint exists in index; **attempted once 2026-12-18 — also captcha-blocked (HTTP 202, HTML challenge body, not RSS)** |
| Favicon / site icon | Unknown — the saved challenge pages reference only a `data:` placeholder icon, so no evidence of the real site icon | `access-evidence/challenge-home.html` |

## What cannot be stated (unknowns)

- Exact theme name, plugin list and versions — invisible behind the challenge (no HTML, no `/sitemap.xml`, no `/feed`).
- Number, URLs and sizes of images, CSS, JS and fonts — no page could be parsed.
- Anything behind `/shop`, `/events`, `/results` beyond the indexed snippets.

## Comparison with sibling backups (same `Web backup file/` tree)

| site | pages backed up | assets downloaded | bytes | access |
|---|---|---|---|---|
| abateas.com | 122 HTML pages | 416 of 654 referenced asset URLs (rest 403 Cloudflare, retried) | 31.47 MB | open (assets partly 403) |
| abateinstitutions.com | 179 HTML pages (186 sitemap URLs, 7 PDFs skipped) | n/a — HTML backup | 9.03 MB pages/ | open |
| **saiac.ch** | **0** | **0** | **0** | **SiteGround CAPTCHA on every URL** |

saiac.ch is the only domain in the tree with no retrievable content at all; its index is therefore a snippet-and-evidence inventory rather than a file backup. Format follows the sibling `Asset Report - abateas.com.md` / `Domain Index - abateinstitutions.com.md` style (totals table, per-type breakdown, notes), adapted to a zero-download situation.

## Recovery pointers

- Raw evidence of the gate: `access-evidence/README.md` (curl command lines, timestamps), `headers-*.txt`, `challenge-*.*`.
- Wayback fallback: none available — zero snapshots per the 2026-12-18 check; this run could not re-verify (web.archive.org unreachable from sandbox, see `access-evidence/wayback-cdx-attempt.log`).
- If access is ever granted (manual browser visit / captcha solved / SiteGround allowlisting), re-run a crawler starting from `/` and `/sitemap.xml`, then mirror `wp-content/` uploads before re-indexing.
