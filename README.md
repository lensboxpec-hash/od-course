# ABATE OD FILES — Optometry research vault + full ABATE website code backup

An **Obsidian vault** researching the **B.Sc Optometry course at ABATE Group of Institutions** (Perinthalmanna, Kerala), paired with a **complete code backup of the three ABATE websites** — 448 HTML pages with their referenced assets — cross-linked from the research notes so every claim can be checked against the saved page code.

Backed up on **2026-12-18**. Every backed-up page records: page title → original live URL → local backup file → byte size → status. All vault content lives inside the single **`Evidence/`** folder.

## Quick start

| You want to… | Do this |
| :--- | :--- |
| Read the research | Start at [index.md](Evidence/index.md) → the 16 notes in `Evidence/Search Info/` (GitHub renders them; every note links its source pages) |
| Browse the vault properly | Open this folder in **Obsidian** — wiki-links `…`, the graph view and the *Abate Embed Viewer* plugin all work there |
| Browse all files as a tree | Open [Folder UI.html](Folder%20UI.html) — desktop-style vault UI: searchable tree, rendered markdown viewer, backlinks panel and a clustered **graph view** (works served, e.g. GitHub Pages, or from disk) |
| Research SAIA (saiac.ch) | Start at [Master/SAIA Search Info Master.md](Evidence/Master/SAIA%20Search%20Info%20Master.md) — 8 notes from a 10-agent sweep; live site is CAPTCHA-blocked, backup + evidence in `Evidence/Site Captures/saiac.ch/` |
| Check a specific saved page | [Master/Master Web Backup.md](Evidence/Master/Master%20Web%20Backup.md) tables A–C: page → original link → local code file |
| Verification log | [Verification ledger](Evidence/Case%20Notes/PDF-A-32%20-%2012-Verification-Ledger-Corrections-Dead-Ends.md) — every live probe and its outcome, dated |

## Repository map

```
ABATE OD FILES/
├── .obsidian/                     ← vault config + community plugin (Abate Embed Viewer)
└── Evidence/                      ← ALL vault content, one folder with subfolders
    ├── Case Notes/                ← PDF-A/B/C dossier notes + START HERE + verification ledger
    ├── Master/                    ← curated indexes (Search Info Master, Master Web Backup)
    ├── Search Info/
    │   ├── saiac/                 ← SAIA (saiac.ch) research notes
    │   └── abate/                 ← 16 numbered research notes (01 Overview … 19 Forms)
    ├── Site Captures/
    │   ├── abateinstitutions.com/ ← 180 pages + css/js/images/vendor/abate-admin assets
    │   ├── abatehospital.com/     ← 146 pages + referenced assets + asset report
    │   ├── abateas.com/           ← 122 pages + wp-content/wp-includes/vendor assets
    │   └── saiacc.ch capture      ← saiac.ch pages + assets
    └── index.md                   ← GitHub-rendered vault index (start here)
```

`Folder UI.html` and `index.html` sit at the repository root as the browser entry points.

## Backup stats

| Domain folder | Pages backed up | Size | Inventory | Sitemap source |
| :--- | :--- | :--- | :--- | :--- |
| `abateinstitutions.com/` | **180 HTML** | 8.61 MB | [Domain Index (186 rows)](Evidence/Site%20Captures/abateinstitutions.com/Domain%20Index%20-%20abateinstitutions.com.md) | sitemap.xml (186 URLs = 179 HTML + 7 PDFs) |
| `abatehospital.com/` | **146 HTML** | 9.32 MB | [Domain Index (146 rows)](Evidence/Site%20Captures/abatehospital.com/Domain%20Index%20-%20abatehospital.com.md) | sitemap.xml (146 URLs) |
| `abateas.com/` | **122 HTML** | 25.31 MB | [Domain Index (122 rows)](Evidence/Site%20Captures/abateas.com/Domain%20Index%20-%20abateas.com.md) | sitemap_index.xml → 14 child sitemaps |
| **Total** | **448 HTML ≈ 43.2 MB** | | plus 2 master files, 16 notes, 3 domain indexes | |

Assets downloaded next to the pages (CSS / JS / fonts / images, organized like the sites' own paths, third-party CDNs under `vendor/`): `abateinstitutions.com` ships its css/js/images/vendor since the first backup; `abateas.com` and `abatehospital.com` asset pulls are summarized in their **asset reports** — every page still references its original live URLs, so pages also render if the sites are up.

## How the backup was made

- Discovery per domain: `robots.txt` → sitemap(s) → full URL list, then every HTML page downloaded and **re-verified on disk** (HTTP 200, non-empty, no bot-check pages); PDFs/media/feeds listed but not treated as pages.
- Numbering is unique across domains: institutions 01–182, hospital 201–345 (+ legacy #25), abateas 401–521 (+ legacy #26, renumbered +100 at merge to avoid overlap).
- Soft-404 pages (server returned a "page not found" template with HTTP 200) are saved as returned and **flagged** in the Domain Indexes: institutions #116, #164–169; hospital #329, #331–333.
- The HTML files are the **actual server code, unmodified** — original URLs stay inside, so the files are verifiable evidence, not restyled copies.

## Notices

- The HTML backups and images belong to their respective owners (Abate Group sites); they are archived here **unchanged for research/verification purposes** alongside the student's own notes.
- Wiki-links (`…`) inside notes resolve in **Obsidian only**; on GitHub, use [index.md](Evidence/index.md) and the master files, whose cross-links are standard markdown.
- This repository has **no license** — reuse beyond personal research is not granted by its presence here.
