---
title: Master Web Backup
aliases:
  - Web Index
  - Web Backup Index
tags:
  - abate
  - web-backup
  - index
  - sources
created: 2026-12-18
updated: 2026-12-18
type: index
---

# Master Web Backup — ABATE Web Backup (Web Index)

← Back to [[Search Info Master]] · Location: this file lives in the `Master/` folder (all masters together) · backup code files are in the sibling `Web backup file/` folder at vault root, organised by domain below

> [!info] What is this?
> This folder is a **proper code backup** of the ABATE websites (replacing screenshots).
> For every page below: **Page Name + Original Link + where its CODE file exists in this backup folder**.
> If the live website changes or a page is removed, the backed-up HTML code here still shows what the page said on 2026-12-18.

## Folder Map

```
Master/                                   ← all master files together (this file lives here)
├── Search Info Master.md               ← master for Search Information notes (§§01–16)
└── Master Web Backup.md                ← you are here (master index, curated tables A–C)

Web backup file/                          ← at vault root, outside Search Information/
├── abateinstitutions.com/                ← DOMAIN folder (180 pages)
│   ├── Domain Index - abateinstitutions.com.md  ← FULL inventory (186 sitemap rows)
│   ├── sitemap.xml                       ← site's own sitemap (186 URLs listed)
│   └── pages/                            ← 01–24, 27–182 (25/26 live in other domains)
│                                           notes embed THESE files directly;
│                                           plugin highlights in-memory (see §16)
├── abatehospital.com/                    ← DOMAIN folder (146 pages)
│   ├── Domain Index - abatehospital.com.md      ← FULL inventory (146 rows)
│   ├── sitemap.xml                       ← site's sitemap (146 URLs)
│   └── pages/                            ← #25 + 201–345
└── abateas.com/                          ← DOMAIN folder (122 pages)
    ├── Domain Index - abateas.com.md      ← FULL inventory (122 rows)
    ├── sitemap_index.xml                  ← Yoast sitemap index (14 child sitemaps)
    └── pages/                            ← #26 + 401–521
```

## Backup Stats

- **Backed up (complete per domain, 2026-12-18):** **448 HTML pages** — abateinstitutions.com **180** files (8.61 MB) · abatehospital.com **146** files (9.32 MB) · abateas.com **122** files (25.31 MB) · **Total ≈ 43.2 MB**. All HTTP 200, real code verified per file (no bot-check/blank pages), downloaded by 3 parallel agents (one per domain) and re-verified on disk at merge.
- **Full inventories:** [[Domain Index - abateinstitutions.com]] (186 sitemap rows) · [[Domain Index - abatehospital.com]] (146 rows) · [[Domain Index - abateas.com]] (122 rows) — every page: No. → Title → Original URL → Backup File → Bytes → Status. Tables A–C below keep the curated optometry-relevant subset (01–40) with “Used In” links.
- **Site inventory sources:** [abateinstitutions.com/sitemap.xml](https://abateinstitutions.com/sitemap.xml) (186 URLs = 179 HTML + 7 PDFs; PDFs skipped as non-HTML and listed in its Domain Index) · [abatehospital.com/sitemap.xml](https://abatehospital.com/sitemap.xml) (146 URLs) · [abateas.com/sitemap_index.xml](https://abateas.com/sitemap_index.xml) (Yoast index → 14 child sitemaps, 122 unique page URLs after filtering feeds/media)
- **Soft-404 flags (saved as returned, flagged in Domain Indexes):** institutions 7 architecture-news pages (#116, #164–169 at download time, custom “404 Page Not Found” template with HTTP 200) · hospital 4 blog pages (#329, #331–333). Also: institutions’ pre-existing #40 (duration-of-optometry) is **not** in its sitemap — accounted for separately in its Domain Index, hence 180 files vs 179 sitemap HTML pages.
- **Numbering:** file numbers are unique across domains at merge — institutions 01–182 (25/26 belong to the other domains), hospital 201–345 (+ legacy #25), AS 401–521 (+ legacy #26, renumbered +100 at merge to avoid overlap with hospital’s 201–345 range).

> [!note] About opening the HTML files
> These are the **actual HTML code files** from the server. The pages reference CSS/JS/images from the original site (those URLs are inside the code), so opening a file offline may look plain/un-styled and images may need internet. The text, links, and code themselves are fully saved locally.
> **In Obsidian:** `.obsidian/app.json` now has *Detect all file extensions* ON (`detectAllFileExtensions` + `showUnsupportedFiles`), so `.html` files show in the file explorer after reloading the vault (Ctrl+R / reopen). Obsidian still can't render HTML natively — right-click / open in browser to view a page properly; notes embed `pages/` files directly and the ABATE Embed Viewer plugin highlights claims in-memory (no copies, no custom pages).

## How To Read The Tables

| Column | Meaning |
| :--- | :--- |
| **No.** | Backup number — matches the file number in `<domain>/pages/` |
| **Page** | Page title taken from the backed-up HTML `<title>` |
| **Original Link** | The live URL on the internet (click to open original) |
| **Code Exists In** | Local development file in this backup folder (click to open the saved code) |
| **Used In** | Our Search Information note(s) that use this page |

---

## A. Core Institution Pages (01–24)

| No. | Page | Original Link | Code Exists In | Used In |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Abate Group of Institutions | [abateinstitutions.com](https://abateinstitutions.com/) | [pages/01-home.html](../Web backup file/abateinstitutions.com/pages/01-home.html) | [[01 - Overview and About]] |
| 02 | Optometry Courses in Kerala \| Best Optometry Colleges | [abateinstitutions.com/optometry](https://abateinstitutions.com/optometry/) | [pages/02-optometry.html](../Web backup file/abateinstitutions.com/pages/02-optometry.html) | [[01 - Overview and About]], [[02 - Courses Offered]], [[05 - Career Opportunities]] |
| 03 | Top B.Sc Optometry College in Kerala | [bsc-optometry.php](https://abateinstitutions.com/optometry/bsc-optometry.php) | [pages/03-bsc-optometry.html](../Web backup file/abateinstitutions.com/pages/03-bsc-optometry.html) | [[02 - Courses Offered]], [[03 - BSc Optometry Course Structure]], [[04 - Eligibility and Admission]] |
| 04 | B.Sc. Optometry KUHS at Abate, Perinthalmanna | [bsc-optometry-kuhs.php](https://abateinstitutions.com/optometry/bsc-optometry-kuhs.php) | [pages/04-bsc-optometry-kuhs.html](../Web backup file/abateinstitutions.com/pages/04-bsc-optometry-kuhs.html) | [[11 - Affiliation and Certification]] |
| 05 | Fellowship in Optometry at Abate | [fellowship-optometry.php](https://abateinstitutions.com/optometry/fellowship-optometry.php) | [pages/05-fellowship-optometry.html](../Web backup file/abateinstitutions.com/pages/05-fellowship-optometry.html) | [[02 - Courses Offered]] |
| 06 | CCOT Optical Fitting Course in Perinthalmanna, Calicut, Kannur | [ccot-optical-fitting.php](https://abateinstitutions.com/optometry/ccot-optical-fitting.php) | [pages/06-ccot-optical-fitting.html](../Web backup file/abateinstitutions.com/pages/06-ccot-optical-fitting.html) | [[02 - Courses Offered]] |
| 07 | Our Branches \| Perinthalmanna, Calicut, Kannur, Coimbatore, Chennai | [branches.php](https://abateinstitutions.com/branches.php) | [pages/07-branches.html](../Web backup file/abateinstitutions.com/pages/07-branches.html) | [[06 - Branches and Contact]], [[14 - Branch Comparison]] |
| 08 | BSc Optometry Colleges in Malappuram | [perinthalmanna](https://abateinstitutions.com/perinthalmanna/) | [pages/08-perinthalmanna.html](../Web backup file/abateinstitutions.com/pages/08-perinthalmanna.html) | [[04 - Eligibility and Admission]], [[11 - Affiliation and Certification]], [[14 - Branch Comparison]] |
| 09 | Optometry Course in Calicut | [calicut](https://abateinstitutions.com/calicut/) | [pages/09-calicut.html](../Web backup file/abateinstitutions.com/pages/09-calicut.html) | [[11 - Affiliation and Certification]], [[14 - Branch Comparison]] |
| 10 | BSc Optometry Colleges in Kannur | [kannur](https://abateinstitutions.com/kannur/) | [pages/10-kannur.html](../Web backup file/abateinstitutions.com/pages/10-kannur.html) | [[11 - Affiliation and Certification]], [[14 - Branch Comparison]] |
| 11 | Optometry course in Coimbatore | [coimbatore](https://abateinstitutions.com/coimbatore/) | [pages/11-coimbatore.html](../Web backup file/abateinstitutions.com/pages/11-coimbatore.html) | [[10 - Fees Salary and Placements]], [[12 - Government Jobs and Higher Studies]], [[14 - Branch Comparison]] |
| 12 | Optometry course in Chennai | [chennai](https://abateinstitutions.com/chennai/) | [pages/12-chennai.html](../Web backup file/abateinstitutions.com/pages/12-chennai.html) | [[02 - Courses Offered]], [[11 - Affiliation and Certification]], [[14 - Branch Comparison]] |
| 13 | About Us | [about.php](https://abateinstitutions.com/about.php) | [pages/13-about.html](../Web backup file/abateinstitutions.com/pages/13-about.html) | [[01 - Overview and About]], [[07 - History Timeline]] |
| 14 | Student Life \| Abate Group of Institutions | [student-life.php](https://abateinstitutions.com/student-life.php) | [pages/14-student-life.html](../Web backup file/abateinstitutions.com/pages/14-student-life.html) | [[13 - Student Life Alumni and Reviews]] |
| 15 | Alumni \| Abate Group of Institutions | [alumni.php](https://abateinstitutions.com/alumni.php) | [pages/15-alumni.html](../Web backup file/abateinstitutions.com/pages/15-alumni.html) | [[13 - Student Life Alumni and Reviews]] |
| 16 | Contact (Thank you) | [contact.php](https://abateinstitutions.com/contact.php) | [pages/16-contact.html](../Web backup file/abateinstitutions.com/pages/16-contact.html) | [[06 - Branches and Contact]] |
| 17 | Admission | [application-form.php](https://abateinstitutions.com/application-form.php) | [pages/17-application-form.html](../Web backup file/abateinstitutions.com/pages/17-application-form.html) | [[04 - Eligibility and Admission]] |
| 18 | Explore Our Courses at Abate Institutions | [courses.php](https://abateinstitutions.com/courses.php) | [pages/18-courses.html](../Web backup file/abateinstitutions.com/pages/18-courses.html) | [[02 - Courses Offered]] |
| 19 | Our Campus (Facilities) | [facilities.php](https://abateinstitutions.com/facilities.php) | [pages/19-facilities.html](../Web backup file/abateinstitutions.com/pages/19-facilities.html) | [[01 - Overview and About]] |
| 20 | About Optometry Department | [optometry/about.php](https://abateinstitutions.com/optometry/about.php) | [pages/20-optometry-about.html](../Web backup file/abateinstitutions.com/pages/20-optometry-about.html) | [[01 - Overview and About]] |
| 21 | Student Life in Optometry Department | [optometry/student-life.php](https://abateinstitutions.com/optometry/student-life.php) | [pages/21-optometry-student-life.html](../Web backup file/abateinstitutions.com/pages/21-optometry-student-life.html) | [[13 - Student Life Alumni and Reviews]] |
| 22 | Optometry Alumni — Success Stories | [optometry/alumni.php](https://abateinstitutions.com/optometry/alumni.php) | [pages/22-optometry-alumni.html](../Web backup file/abateinstitutions.com/pages/22-optometry-alumni.html) | [[13 - Student Life Alumni and Reviews]] |
| 23 | Contact Optometry Department | [optometry/contact.php](https://abateinstitutions.com/optometry/contact.php) | [pages/23-optometry-contact.html](../Web backup file/abateinstitutions.com/pages/23-optometry-contact.html) | [[06 - Branches and Contact]] |
| 24 | Facilities (Optometry) | [optometry/facilities.php](https://abateinstitutions.com/optometry/facilities.php) | [pages/24-optometry-facilities.html](../Web backup file/abateinstitutions.com/pages/24-optometry-facilities.html) | [[01 - Overview and About]] |

## B. Group / Hospital Pages (25–26)

| No. | Page | Original Link | Code Exists In | Used In |
| :--- | :--- | :--- | :--- | :--- |
| 25 | Best Eye Hospital in Kerala \| Eye Clinic in Kerala | [abatehospital.com](https://abatehospital.com/) | [pages/25-abate-eye-hospital.html](../Web backup file/abatehospital.com/pages/25-abate-eye-hospital.html) | [[08 - Abate Eye Hospital and Group]] |
| 26 | About Us — Abate AS | [abateas.com/about](https://abateas.com/about/) | [pages/26-abate-as-about.html](../Web backup file/abateas.com/pages/26-abate-as-about.html) | [[01 - Overview and About]], [[07 - History Timeline]], [[08 - Abate Eye Hospital and Group]] |

## C. Optometry Articles / News Pages (27–40)

| No. | Page | Original Link | Code Exists In | Used In |
| :--- | :--- | :--- | :--- | :--- |
| 27 | Govt Jobs After BSc Optometry: Eligibility and How to Apply | [govt-jobs-after-bsc-optometry](https://abateinstitutions.com/news-events/govt-jobs-after-bsc-optometry) | [pages/27-govt-jobs-after-bsc.html](../Web backup file/abateinstitutions.com/pages/27-govt-jobs-after-bsc.html) | [[05 - Career Opportunities]], [[12 - Government Jobs and Higher Studies]] |
| 28 | BSc Optometry Syllabus: A Complete Curriculum Guide | [bsc-optometry-syllabus](https://abateinstitutions.com/news-events/bsc-optometry-syllabus) | [pages/28-bsc-syllabus-article.html](../Web backup file/abateinstitutions.com/pages/28-bsc-syllabus-article.html) | [[03 - BSc Optometry Course Structure]] |
| 29 | After B.Sc Optometry, What Can I Do? | [after-bsc-optometry-what-can-do](https://abateinstitutions.com/news-events/after-bsc-optometry-what-can-do) | [pages/29-after-bsc-optometry.html](../Web backup file/abateinstitutions.com/pages/29-after-bsc-optometry.html) | [[05 - Career Opportunities]] |
| 30 | The Growing Scope of Optometry | [scope-of-optometry-course](https://abateinstitutions.com/news-events/scope-of-optometry-course) | [pages/30-scope-of-optometry.html](../Web backup file/abateinstitutions.com/pages/30-scope-of-optometry.html) | [[05 - Career Opportunities]] |
| 31 | Difference Between Optometry and Ophthalmology | [difference-between-optometry-and-ophthalmology](https://abateinstitutions.com/news-events/difference-between-optometry-and-ophthalmology) | [pages/31-difference-optometry-ophthalmology.html](../Web backup file/abateinstitutions.com/pages/31-difference-optometry-ophthalmology.html) | [[05 - Career Opportunities]] |
| 32 | How to become an optometrist in India? | [how-to-become-an-optometrist](https://abateinstitutions.com/news-events/how-to-become-an-optometrist) | [pages/32-how-to-become-optometrist.html](../Web backup file/abateinstitutions.com/pages/32-how-to-become-optometrist.html) | [[04 - Eligibility and Admission]], [[05 - Career Opportunities]] |
| 33 | What Is the Qualification of an Optometrist Course? | [what-is-the-qualification-of-optometrist-course](https://abateinstitutions.com/news-events/what-is-the-qualification-of-optometrist-course) | [pages/33-optometrist-qualification.html](../Web backup file/abateinstitutions.com/pages/33-optometrist-qualification.html) | [[04 - Eligibility and Admission]] |
| 34 | Government Jobs for Optometry Graduates | [government-jobs-for-optometry-graduates](https://abateinstitutions.com/news-events/government-jobs-for-optometry-graduates) | [pages/34-government-jobs-optometry.html](../Web backup file/abateinstitutions.com/pages/34-government-jobs-optometry.html) | [[12 - Government Jobs and Higher Studies]] |
| 35 | Can Optometrists Work Abroad? | [can-optometrists-work-abroad](https://abateinstitutions.com/news-events/can-optometrists-work-abroad) | [pages/35-optometrists-work-abroad.html](../Web backup file/abateinstitutions.com/pages/35-optometrists-work-abroad.html) | [[12 - Government Jobs and Higher Studies]], [[13 - Student Life Alumni and Reviews]] |
| 36 | Higher Studies Options After BSc Optometry | [higher-studies-options-after-bsc-optometry](https://abateinstitutions.com/news-events/higher-studies-options-after-bsc-optometry) | [pages/36-higher-studies-optometry.html](../Web backup file/abateinstitutions.com/pages/36-higher-studies-optometry.html) | [[12 - Government Jobs and Higher Studies]] |
| 37 | Career Opportunities for Optometry Graduates in the Middle East | [career-opportunities-for-optometry-graduates-middle-east](https://abateinstitutions.com/news-events/career-opportunities-for-optometry-graduates-middle-east) | [pages/37-middle-east-careers.html](../Web backup file/abateinstitutions.com/pages/37-middle-east-careers.html) | [[05 - Career Opportunities]], [[13 - Student Life Alumni and Reviews]] |
| 38 | Is BSc Optometry and Bachelor of Optometry the Same? | [is-bsc-optometry-and-bachelor-of-optometry-the-same](https://abateinstitutions.com/news-events/is-bsc-optometry-and-bachelor-of-optometry-the-same) | [pages/38-bsc-vs-bachelor-optometry.html](../Web backup file/abateinstitutions.com/pages/38-bsc-vs-bachelor-optometry.html) | [[02 - Courses Offered]] |
| 39 | Bachelor of Optometry: A Complete Guide | [bachelor-of-optometry](https://abateinstitutions.com/news-events/bachelor-of-optometry) | [pages/39-bachelor-of-optometry-article.html](../Web backup file/abateinstitutions.com/pages/39-bachelor-of-optometry-article.html) | [[02 - Courses Offered]] |
| 40 | Duration of Optometry Course: A Complete Guide | [duration-of-optometry-course](https://abateinstitutions.com/news-events/duration-of-optometry-course) | [pages/40-duration-of-optometry.html](../Web backup file/abateinstitutions.com/pages/40-duration-of-optometry.html) | [[03 - BSc Optometry Course Structure]], [[11 - Affiliation and Certification]] |

## D. Complete Per-Domain Inventories (All Pages)

Downloaded 2026-12-18 by three parallel agents, one per domain, then re-verified at merge (file counts, byte sizes, index references):

| Domain Folder | Pages Backed Up | Size | Full Inventory (every page: No. → Title → Original URL → Backup File → Bytes → Status) | Discovery / Sitemap | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `abateinstitutions.com/` | **180 HTML** (01–24, 27–182) | 8.61 MB | [[Domain Index - abateinstitutions.com]] (186 rows) | [sitemap.xml](../Web backup file/abateinstitutions.com/sitemap.xml) — 186 URLs = 179 HTML + 7 PDFs (PDFs listed as skipped/non-HTML) | 0 failures; 7 soft-404 architecture-news pages saved as returned & flagged; No. 40 is on disk but not in sitemap (accounted for in its Domain Index) |
| `abatehospital.com/` | **146 HTML** (#25 + 201–345) | 9.32 MB | [[Domain Index - abatehospital.com]] (146 rows) | [sitemap.xml](../Web backup file/abatehospital.com/sitemap.xml) — 146 URLs (also in robots.txt) | 0 failures; 4 soft-404 blog pages (#329, #331–333) saved as returned & flagged |
| `abateas.com/` | **122 HTML** (#26 + 401–521) | 25.31 MB | [[Domain Index - abateas.com]] (122 rows) | [sitemap_index.xml](../Web backup file/abateas.com/sitemap_index.xml) → 14 child sitemaps → 122 unique page URLs (feeds/media filtered; link crawl found 0 extra) | 0 failures; renumbered 301–421 → 401–521 at merge to avoid overlap with hospital range |

**Total: 448 HTML pages, ≈43.2 MB** in `Web backup file/<domain>/pages/`.

## E. Site Inventory Files

| File | Original Link | Code Exists In |
| :--- | :--- | :--- |
| Sitemap — abateinstitutions.com (186 URLs) | [abateinstitutions.com/sitemap.xml](https://abateinstitutions.com/sitemap.xml) | [sitemap.xml](../Web backup file/abateinstitutions.com/sitemap.xml) |
| Sitemap — abatehospital.com (146 URLs) | [abatehospital.com/sitemap.xml](https://abatehospital.com/sitemap.xml) | [sitemap.xml](../Web backup file/abatehospital.com/sitemap.xml) |
| Sitemap index — abateas.com (Yoast, 14 child sitemaps) | [abateas.com/sitemap_index.xml](https://abateas.com/sitemap_index.xml) | [sitemap_index.xml](../Web backup file/abateas.com/sitemap_index.xml) |

## New Discovery From This Backup

> [!important] KUHS Page Found (No. 04)
> The sitemap crawl found a separate page: **“B.Sc. Optometry KUHS at Abate, Perinthalmanna”** (`pages/04-bsc-optometry-kuhs.html`) — a KUHS (Kerala University of Health Sciences) route, different from the Alagappa University claim on other branch pages. Its eligibility is also different: **80% marks in PCB, LBS merit interviews** (see rendered claim block in §11). Verify with the institute which degree/affiliation applies to your branch and batch. See [[11 - Affiliation and Certification]] and [[16 - Web Backup and Sources]].

## Rendered Claim Blocks (from backup code)

Exact claimed sections are embedded in the section notes as rendered section blocks (real ABATE UI from the backup code, same HTML/CSS, no screenshots, no markdown-only blocks) with **Visit live website** + **Backup code** buttons — each block links back to the backup code file below, and opens at the highlighted claim (`#claim`):

| Claim | Rendered In | Backup Code |
| :--- | :--- | :--- |
| Alagappa University certification | [[11 - Affiliation and Certification]] | [pages/08-perinthalmanna.html](../Web backup file/abateinstitutions.com/pages/08-perinthalmanna.html) |
| KUHS B.Sc. Optometry (80% eligibility) | [[11 - Affiliation and Certification]] | [pages/04-bsc-optometry-kuhs.html](../Web backup file/abateinstitutions.com/pages/04-bsc-optometry-kuhs.html) |
| Integrated 4+1 & Swiss certificate | [[02 - Courses Offered]] | [pages/12-chennai.html](../Web backup file/abateinstitutions.com/pages/12-chennai.html) |
| B.Sc. eligibility 55% PCB | [[04 - Eligibility and Admission]] | [pages/03-bsc-optometry.html](../Web backup file/abateinstitutions.com/pages/03-bsc-optometry.html) |
| Fellowship 60% + duration | [[02 - Courses Offered]] | [pages/05-fellowship-optometry.html](../Web backup file/abateinstitutions.com/pages/05-fellowship-optometry.html) |
| Fresher salary ₹15k–35k | [[10 - Fees Salary and Placements]] | [pages/11-coimbatore.html](../Web backup file/abateinstitutions.com/pages/11-coimbatore.html) |
| Kerala PSC Grade II + No NEET | [[12 - Government Jobs and Higher Studies]] | [pages/27-govt-jobs-after-bsc.html](../Web backup file/abateinstitutions.com/pages/27-govt-jobs-after-bsc.html) |

## How To Add More Pages Later

1. Download the page HTML into its **domain folder** `<domain>/pages/` with the next number in that domain's range — institutions next **183**, hospital next **346**, AS next **522** (create a new domain folder + range, e.g. 601+, if the site is new)
2. Add a row to that domain's **Domain Index** file (full inventory), and — if it's optometry-relevant — also to curated tables A–C above: Page title → Original Link → `<domain>/pages/<next>-<name>.html` → Used In
3. Link it from the relevant section note (01–16) and from [[Search Info Master]]

---

**Notes folder (sibling):** `Search Information` · **Master page:** [[Search Info Master]] · **Search log:** [[15 - Search Sources and Updates]]

## Connections — detective pass

- [[01 - Same Operator - Cross-Domain Evidence]] — grep of these backup files shows institutions `16-contact.html` and hospital `202-about.html` share one SalesIQ chat org, 36-char prefix `b53d029d0c6cc8b326208ae8ec29e156`
- [[19 - Forms Widgets and Tracker Fingerprints]] — machine-extracted from this 448-page crawl: 9 Zoho Forms under account `virtualoffice10636` on 78 institutions + 3 hospital pages, GetOptometryCourseDetails1 ×24
- [[19 - JavaScript Forms and Tracker Analysis]] — full formperma inventory from the same corpus, plus GA4 `G-DSFTVWCW5B` vs `G-C49FMFWT28` and the three Facebook pixel IDs
- [[08 - Methodology - How We Found It]] — its §2 grep ran over this exact `Web backup file` tree and counted 81 pages embedding `virtualoffice10636`
- [[07 - Cross Mentions and Public Endorsements]] — backup pages 405/497/521 carry the identical Gataby keynote sentence; `11-coimbatore.html` and `12-chennai.html` carry the "Indian Embassy Attested -Switzerland" HTML comment
- [[SAIA 08 - SAIA and ABATE Connection]] — page 405 (convocation 2026, Khayaal Palace Mankada, 200+ graduates incl. OD stream) is the keynote evidence: "Dr. Fauz Gataby, Director of the Swiss American International Academy"
- [[06 - The Middlemen - Shone and Mentegoz]] — backup page 434 quotes Abate founder Samsudeen (DIN 01812828) as partner in Shone Softech LLP; meta author `ashique@mentegoz.in` sits in 27 backed-up files
- [[17 - People Directory (OSINT)]] — its people were extracted from these 448 pages by `extract_people.py` (91 people)
- [[10 - Infrastructure and Domain Fingerprints]] — its tracker table rests on this capture: 180/146/122 pages per site; abateas.com frozen `WordPress 7.1.5 / Elementor 4.4.1` meta with no static GA/pixel IDs
- [[PDF-A-09 - 8-Technical-Fingerprint-abateinstitutions-co]] — the Hostinger side of the backup: origin 147.93.99.216 (hcdn), PHP 8.2.36/LiteSpeed, own admin at `/abate-admin/`
- [[Evidence Master]] — the three chunked research PDFs (PDF-A/PDF-B/PDF-C) were cross-checked page-by-page against this backup
- [[11 - Affiliation and Certification]] — its rendered claim blocks come from backup pages `08-perinthalmanna.html` (Alagappa), `04-bsc-optometry-kuhs.html` (KUHS, 80% PCB + LBS interviews), `12-chennai.html` (Swiss certificate)
- [[02 - Courses Offered]] — the Chennai integrated 4+1 claim and the GetIntegratedOptometryCourseDetailsChennai formperma (×2 pages) tie this backup to SAIA's OD funnel
- [[16 - Web Backup and Sources]] — the index of rendered claim blocks embedded from these code files
- [[20 - Web Backup Rendering Audit]] — why some backed-up pages render broken and how the viewer fixes it (injected `<base href>`, sandboxed iframe)
- [[SAIA Search Info Master]] — the sibling `saiac.ch` folder in this backup tree produced zero code files (HTTP 202 `sg-captcha` on every URL); [[Asset Report - saiac.ch]] and [[Web Index - saiac.ch]] document the 17 URLs instead
- [[Domain Index - abateinstitutions.com]] · [[Domain Index - abatehospital.com]] · [[Domain Index - abateas.com]] — the 186/146/122-row inventories behind section D
- [[00 - START HERE - The Case in Ten Points]] — point 6 counts 78 captured Abate pages under one Zoho account; point 10 names the five branch cities in tables A and C
