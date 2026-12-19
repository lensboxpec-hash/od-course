---
title: Web Backup and Sources - ABATE
tags:
  - abate
  - web-backup
  - sources
  - evidence
created: 2026-12-18
updated: 2026-12-18
type: evidence
---

# 16 — Web Backup and Sources

← Back to [[Search Info Master]]

> [!info] Proper code backup (replaces screenshots)
> Screenshots looked unclear, so evidence is now stored properly: **actual HTML code files** downloaded from the official ABATE websites on **2026-12-18**.
>
> **Index of everything:** [[Master Web Backup]] — for each page it shows: Page Name → Original Link → where its code file exists in this backup folder → which of our notes use it.

## Where Everything Lives

```
D:\OD COURSE\                          ← vault root
├── Master/                             ← ALL MASTER FILES TOGETHER
│   ├── Search Info Master.md           ← master for these notes (alias: ABATE Master)
│   └── Master Web Backup.md            ← master index for the web backup (alias: Web Index)
├── Search Information/                 ← NOTES only (this folder)
│   ├── 01 … 15 - section notes         ← information (each ends with Sources)
│   └── 16 - Web Backup and Sources.md  ← you are here
└── Web backup file/                    ← SEPARATE folder, outside Search Information
    ├── abateinstitutions.com/          ← DOMAIN folder (180 pages)
    │   ├── Domain Index - abateinstitutions.com.md  ← FULL inventory (186 rows)
    │   ├── sitemap.xml                 ← site's own inventory (186 URLs listed)
    │   └── pages/                      ← real HTML code (01–24, 27–182) — notes embed THESE files directly
    ├── abatehospital.com/              ← DOMAIN folder (146 pages)
    │   ├── Domain Index - abatehospital.com.md      ← FULL inventory (146 rows)
    │   ├── sitemap.xml
    │   └── pages/                      ← #25 + 201–345
    └── abateas.com/                    ← DOMAIN folder (122 pages)
        ├── Domain Index - abateas.com.md          ← FULL inventory (122 rows)
        ├── sitemap_index.xml
        └── pages/                      ← #26 + 401–521
```

## Embedded Real-Page Claim Blocks (from backup code — no screenshots, no copies)

> [!info] Better view, no images needed
> The exact claimed sections below are **embedded directly in their section notes** as rendered section blocks — the real ABATE HTML/CSS section extracted from the backed-up code in `Web backup file/<domain>/pages/` (not markdown text blocks, not screenshots) — each with **Visit live website** and **Backup code** buttons underneath, so anyone can see it exactly as on the site and verify it in the code file.
>
> **No duplicate copies:** the notes embed the **untouched backup pages themselves** (`pages/*.html#claim=<key>`) — the ABATE Embed Viewer plugin (in `.obsidian/plugins/abate-embed-viewer/`) injects the highlight + auto-scroll **in memory only** when rendering, and hides the enquiry popup for viewing. Files on disk are never modified, so there are no custom-made snippet pages to maintain. Buttons under each embed: **Visit live website** (internet copy) + **Backup code** (the same local file, opened directly).
> **Click-to-jump:** every embed link below/in the notes ends with `#claim=<key>` — the plugin reads the key, highlights that exact text inside the real page, and **auto-scrolls straight to it**.
>
> Rendered with auto-jump: [01 Alagappa](../Web backup file/abateinstitutions.com/pages/08-perinthalmanna.html#claim=alagappa) · [02 KUHS](../Web backup file/abateinstitutions.com/pages/04-bsc-optometry-kuhs.html#claim=kuhs) · [03 Chennai Integrated](../Web backup file/abateinstitutions.com/pages/12-chennai.html#claim=chennai) · [04 B.Sc. Eligibility](../Web backup file/abateinstitutions.com/pages/03-bsc-optometry.html#claim=bsc) · [05 Fellowship](../Web backup file/abateinstitutions.com/pages/05-fellowship-optometry.html#claim=fellowship) · [06 Salary](../Web backup file/abateinstitutions.com/pages/11-coimbatore.html#claim=salary) · [07 Govt Jobs PSC](../Web backup file/abateinstitutions.com/pages/27-govt-jobs-after-bsc.html#claim=govt) · [08 First College 2005](../Web backup file/abateinstitutions.com/pages/13-about.html#claim=history) · [09 No NEET](../Web backup file/abateinstitutions.com/pages/11-coimbatore.html#claim=neet)

| Claim Block | Rendered In | Original Backup Code |
| :--- | :--- | :--- |
| Alagappa University certification | [[11 - Affiliation and Certification]] | [pages/08-perinthalmanna.html](../Web backup file/abateinstitutions.com/pages/08-perinthalmanna.html) |
| KUHS B.Sc. Optometry (80% eligibility) | [[11 - Affiliation and Certification]] | [pages/04-bsc-optometry-kuhs.html](../Web backup file/abateinstitutions.com/pages/04-bsc-optometry-kuhs.html) |
| Integrated 4+1 & Swiss certificate | [[02 - Courses Offered]], [[11 - Affiliation and Certification]] | [pages/12-chennai.html](../Web backup file/abateinstitutions.com/pages/12-chennai.html) |
| B.Sc. eligibility 55% PCB | [[04 - Eligibility and Admission]] | [pages/03-bsc-optometry.html](../Web backup file/abateinstitutions.com/pages/03-bsc-optometry.html) |
| Fellowship 60% + duration | [[02 - Courses Offered]] | [pages/05-fellowship-optometry.html](../Web backup file/abateinstitutions.com/pages/05-fellowship-optometry.html) |
| Fresher salary ₹15k–35k | [[10 - Fees Salary and Placements]] | [pages/11-coimbatore.html](../Web backup file/abateinstitutions.com/pages/11-coimbatore.html) |
| Kerala PSC Grade II + No NEET | [[12 - Government Jobs and Higher Studies]] | [pages/27-govt-jobs-after-bsc.html](../Web backup file/abateinstitutions.com/pages/27-govt-jobs-after-bsc.html), [pages/11-coimbatore.html](../Web backup file/abateinstitutions.com/pages/11-coimbatore.html) |
| First optometry college 2005 | [[07 - History Timeline]] | [pages/13-about.html](../Web backup file/abateinstitutions.com/pages/13-about.html) |

## Backup Summary

- **Complete backup (2026-12-18, 3 parallel agents + merge verification): 448 HTML pages, ≈43.2 MB** — abateinstitutions.com **180** (8.61 MB) · abatehospital.com **146** (9.32 MB) · abateas.com **122** (25.31 MB). All verified HTTP 200 with real content (no blank/bot-check pages); soft-404 responses saved as returned and flagged in each Domain Index; institutions' 7 sitemap PDFs are listed as skipped (non-HTML), not downloaded as pages
- **Pages backed up:** the *entire* public HTML of all three domains per their sitemaps — including the 40 optometry-relevant pages used in §§01–15 (home, optometry overview, B.Sc. Optometry, B.Sc. KUHS, Fellowship, CCOT, all 5 branch pages, about, student life, alumni, contact, application form, courses, facilities, Abate Eye Hospital, Abate AS About, 14 optometry articles) **plus** every remaining page (interior design, architecture, fashion, business, ophthalmology, all news/blog/portfolio/job pages, hospital specialties/doctors/branches, AS investor/portfolio/testimonial pages, …)
- **Full mapping:** master [[Master Web Backup]] (curated tables A–C + Section D per-domain totals) and the full per-domain inventories: [[Domain Index - abateinstitutions.com]] · [[Domain Index - abatehospital.com]] · [[Domain Index - abateas.com]] (every page: No. → Title → Original URL → Backup File → Bytes → Status)

> [!note] Opening the backed-up code
> The HTML files are the real server code. They reference CSS/JS/images on the original site, so offline opening may look plain — but all text, links, and code are saved locally even if the live page changes.

## How Our Notes Use This Backup

- **Sections 01–15:** each ends with a **Sources** list (hyperlinks to original pages, which are also backed up in `Web backup file/abateinstitutions.com/pages/`) and a **Web Backup (Code) & Sources** pointer to the Web Index
- **[[11 - Affiliation and Certification]]:** the Perinthalmanna FAQ/Alagappa claim comes from backup file `abateinstitutions.com/pages/08-perinthalmanna.html`; the Chennai/Coimbatore Swiss-certificate claim from `abateinstitutions.com/pages/12-chennai.html` / `abateinstitutions.com/pages/11-coimbatore.html`; plus the newly found KUHS page `abateinstitutions.com/pages/04-bsc-optometry-kuhs.html`
- **[[10 - Fees Salary and Placements]]:** salary ₹15,000–₹35,000 claim is in `abateinstitutions.com/pages/11-coimbatore.html`; fees are not published on any backed-up page — checked across all 448 files in this complete backup
- **[[12 - Government Jobs and Higher Studies]]:** from `abateinstitutions.com/pages/27-govt-jobs-after-bsc.html`

## Source Reference Rules for This Vault

- Every factual section links its **original live source** (hyperlink) **and** points to its **local code backup** via [[Master Web Backup]]
- Institute claims (affiliation, placement, salary, international recognition) are labelled as *claims* — verify with documents before relying on them. See [[11 - Affiliation and Certification]] and [[09 - Questions to Confirm Before Applying]]
- Search log and gaps: [[15 - Search Sources and Updates]]

---

**Previous section:** [[15 - Search Sources and Updates]]  
**Master page:** [[Search Info Master]]  
**Web Index:** [[Master Web Backup]]

## Connections — detective pass

- [[Master Web Backup]] — the index this note summarises: 448 HTML pages ≈43.2 MB (180/146/122), with rows 04 (KUHS), 08 (perinthalmanna FAQ) and 27 (govt-jobs) feeding the claim-block table
- [[15 - Search Sources and Updates]] — the search log this backup made permanent; its "next number after 16" rule produced notes 17–20
- [[20 - Web Backup Rendering Audit]] — computed over this same `Web backup file/` tree: 887 missing relative refs on abateinstitutions.com and the single saiac.ch CAPTCHA capture
- [[Domain Index - abateinstitutions.com]] — the 186-row inventory cited in the backup summary for the institutions domain
- [[Domain Index - abatehospital.com]] — the 146-row inventory for the hospital domain (folder #25 + 201–345)
- [[Domain Index - abateas.com]] — the 122-row inventory for the listed-company domain (folder #26 + 401–521)
- [[Asset Report - abateas.com]] — records the 403-blocked convocation-2026 images (`abate-convocation-2026-for-abateas-*.jpg`) among that domain's assets
- [[DOMAIN-SETUP]] — the same three Abate domains' RDAP facts: GoDaddy registrar with client locks, dns-parking.com NS = Hostinger, abateas.com on Cloudflare
- [[11 - Affiliation and Certification]] — claim blocks: Alagappa (`08-perinthalmanna.html`), KUHS 80% (`04-bsc-optometry-kuhs.html`), Chennai Swiss certificate (`12-chennai.html`)
- [[12 - Government Jobs and Higher Studies]] — Kerala PSC Grade II + No NEET claim block backed by `27-govt-jobs-after-bsc.html` + `11-coimbatore.html`
- [[10 - Fees Salary and Placements]] — the ₹15,000–₹35,000 salary claim (`11-coimbatore.html`) and the fees-not-published check across all 448 files
- [[07 - Cross Mentions and Public Endorsements]] — grep sweep over this backup: `virtualoffice10636` ×96 in 81 files, `gataby` ×5 in 4 files, "swiss american" ×10 in 7 files
- [[08 - Methodology - How We Found It]] — scripts/js_analysis.py extracted trackers/forms/meta from this backup into work/js_analysis.json
- [[10 - Infrastructure and Domain Fingerprints]] — widgetcodes (shared prefix `b53d029d…`) and GA IDs (G-DSFTVWCW5B / G-C49FMFWT28) mined from these HTML files
- [[19 - JavaScript Forms and Tracker Analysis]] — analyses the same capture set this note organises; the folder layout section points at it
- [[01 - Same Operator - Cross-Domain Evidence]] — grades its evidence by citing these backup files by path (16-contact.html, 202-about.html, 201-book-now.html)
