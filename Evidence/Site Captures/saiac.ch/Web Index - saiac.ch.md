---
title: Web Index - saiac.ch
tags:
  - saia
  - web-index
  - backup
created: 2026-12-18
updated: 2026-12-18
---

# Web Index — saiac.ch

Page inventory for **saiac.ch** (SAIA / Swiss American International Academy). Every URL below was surfaced by the **search index (z-ai `web_search`, snippets verified 2026-12-18)**; none of them could be downloaded, because the live site serves a **SiteGround CAPTCHA challenge to every automated request**. No bypass was attempted; nothing was saved from behind the challenge. Raw access evidence is in [`access-evidence/`](access-evidence/).

## Access status (2026-12-18)

- Every attempted URL returns **HTTP 202** with response header **`sg-captcha: challenge`** and `x-robots-tag: noindex`.
- The 168–179-byte body is an HTML meta-refresh redirect to `/.well-known/sgcaptcha/?r=...` (SiteGround bot-challenge interstitial), not the real page.
- URLs attempted and blocked this run: `/` (10:47:25 UTC), `/robots.txt` (10:47:25 UTC), `/sitemap.xml` (10:47:25 UTC), `/feed` (10:47:37 UTC, single documented attempt). Evidence files: `access-evidence/challenge-home.html`, `challenge-robots.txt`, `challenge-sitemap.xml`, `challenge-feed.txt` + matching `headers-*.txt`.

## Page inventory (all URLs known from search-index snippets)

| URL | Page title (from search snippet) | What the snippet shows | Status | First-seen source |
|---|---|---|---|---|
| https://saiac.ch/ | SAIA \| The Autonomous Body in Swiss | Site home; brand line "The Autonomous Body in Swiss" | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/about | About - SAIA | About page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/contact-us | Contact Us | Contact page (footer lists info@saiac.ch, +41 795210179) | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/shop | Shop - SAIA | WooCommerce shop, prices in GBP: "Product Course 1" £3,200; "Graduate of Higher Secondary" £3,000; Keychains £9; Wood postcard £9.50 | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/blog | Blog - SAIA | Blog labelled "Guidance Blog"; last indexed posts Dec 2018 / Jan 2019: 3D-printed corneas; colour-changing drug-delivering contact lenses | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/news | Notifications - SAIA | News/notifications page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/events | Events Archive - SAIA | The Events Calendar plugin archive; demo entries | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/results | Results - SAIA | Exam results, sessions 2019–2023, for Doctor of Optometry / Bachelor of Eyecare Management / Bachelor of Hospitality Management | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/account | Account - SAIA | WooCommerce account page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/bem | Bachelor in Eye Care Management (BEM) | Programme page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/bsm | Bachelor in Software Engineering and Management | Programme page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/doctor-of-optometry | Doctor of Optometry | Programme page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/apply-now | Apply Now - SAIA | Application page | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/business-collaborative-partner | Business collaborative partner | Partner page (also in site footer) | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/portfolio/about-soft-skills | Soft skills | Portfolio entry; tags: Startup Team, Presentations, Zoom, Home Work, Courses | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/portfolio/up-your-skill | Up your skill | Portfolio entry | captcha-blocked — not retrievable 2026-12-18 | search index via z-ai web_search |
| https://saiac.ch/doctor-of-optometry-copy | Doctor of Optometry (copy) | Duplicate/working-copy page; appeared in one snippet only | captcha-blocked — not retrievable 2026-12-18 (not directly attempted) | search index via z-ai web_search |

## Non-HTML endpoints

| URL | Expected content | Status (2026-12-18) |
|---|---|---|
| https://saiac.ch/feed | RSS 2.0 feed (WordPress) | attempted once (`curl -s --max-time 20 "https://saiac.ch/feed"`) — **blocked**: HTTP 202, `sg-captcha: challenge`, `content-type: text/html`, 172-byte challenge body, not RSS. Evidence: `access-evidence/challenge-feed.txt` |
| https://saiac.ch/robots.txt | robots directives | captcha-blocked — HTTP 202 challenge page (evidence: `challenge-robots.txt`) |
| https://saiac.ch/sitemap.xml | XML sitemap | captcha-blocked — HTTP 202 challenge page (evidence: `challenge-sitemap.xml`) |

## Site-wide footer (from search-index snippets)

- Footer link row: Doctor of Optometry · Events · Business collaborative partner · Contact Us · About SAIA · Guidance Blog · Results — all of which correspond to URLs in the table above.
- Footer contact block: **info@saiac.ch** · **+41 795210179**.

## Linked domain

- **www.saiaedu.co** — Bahrain site linked from saiac.ch; NOT captcha-blocked (separate backup/index covers it).

## Wayback Machine fallback

- **Zero Wayback Machine snapshots** for the saiac.ch domain per the earlier check of 2026-12-18 — no archive fallback exists for any page.
- Re-check attempt this run (2026-12-18, ~10:47–10:50 UTC) failed: `web.archive.org` was unreachable from this sandbox (curl exit 28 timeout on the CDX query and on the site root, HTTP 000; WebFetch also timed out). Transcript: `access-evidence/wayback-cdx-attempt.log`. This is an **unreachable-API result, not a verified empty result** — the zero-snapshot finding rests on the earlier same-day check.

## Platform identification (inferred from snippets)

- **WordPress**: `/feed` RSS endpoint, `/robots.txt` + `/sitemap.xml` conventions, page-title patterns.
- **WooCommerce**: `/shop` with priced products (GBP) and `/account` page.
- **The Events Calendar**: `/events` titled "Events Archive - SAIA" (plugin's archive title format), demo entries.
- Portfolio post type: `/portfolio/about-soft-skills`, `/portfolio/up-your-skill`.
