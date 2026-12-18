# OD COURSE — Vault Index (GitHub rendered)

This is the **entry index** for the `od-course` repository. It renders on GitHub with normal markdown links. Wiki-links (`[[...]]`) used inside the vault resolve inside **Obsidian**, not on GitHub — see [README.md](README.md) for the full orientation.

## 1 · Masters (curated indexes)

| File | What it holds |
| :--- | :--- |
| [Master/Master Web Backup.md](Master/Master%20Web%20Backup.md) | Master web-backup index — curated tables A–C (pages 01–40), per-domain inventory tables, claim-block map |
| [Master/Search Info Master.md](Master/Search%20Info%20Master.md) | Master index of all 16 Search Information notes |

## 2 · Search Information (research notes 01–16)

| # | Note |
| :--- | :--- |
| 01 | [Overview and About](Search%20Information/01%20-%20Overview%20and%20About.md) |
| 02 | [Courses Offered](Search%20Information/02%20-%20Courses%20Offered.md) |
| 03 | [BSc Optometry Course Structure](Search%20Information/03%20-%20BSc%20Optometry%20Course%20Structure.md) |
| 04 | [Eligibility and Admission](Search%20Information/04%20-%20Eligibility%20and%20Admission.md) |
| 05 | [Career Opportunities](Search%20Information/05%20-%20Career%20Opportunities.md) |
| 06 | [Branches and Contact](Search%20Information/06%20-%20Branches%20and%20Contact.md) |
| 07 | [History Timeline](Search%20Information/07%20-%20History%20Timeline.md) |
| 08 | [Abate Eye Hospital and Group](Search%20Information/08%20-%20Abate%20Eye%20Hospital%20and%20Group.md) |
| 09 | [Questions to Confirm Before Applying](Search%20Information/09%20-%20Questions%20to%20Confirm%20Before%20Applying.md) |
| 10 | [Fees Salary and Placements](Search%20Information/10%20-%20Fees%20Salary%20and%20Placements.md) |
| 11 | [Affiliation and Certification](Search%20Information/11%20-%20Affiliation%20and%20Certification.md) |
| 12 | [Government Jobs and Higher Studies](Search%20Information/12%20-%20Government%20Jobs%20and%20Higher%20Studies.md) |
| 13 | [Student Life Alumni and Reviews](Search%20Information/13%20-%20Student%20Life%20Alumni%20and%20Reviews.md) |
| 14 | [Branch Comparison](Search%20Information/14%20-%20Branch%20Comparison.md) |
| 15 | [Search Sources and Updates](Search%20Information/15%20-%20Search%20Sources%20and%20Updates.md) |
| 16 | [Web Backup and Sources](Search%20Information/16%20-%20Web%20Backup%20and%20Sources.md) |

## 3 · Web backup file (full code backup, 3 domains)

| Domain folder | Pages | Full inventory | Sitemap |
| :--- | :--- | :--- | :--- |
| [abateinstitutions.com/](Web%20backup%20file/abateinstitutions.com/) | 180 HTML | [Domain Index](Web%20backup%20file/abateinstitutions.com/Domain%20Index%20-%20abateinstitutions.com.md) | [sitemap.xml](Web%20backup%20file/abateinstitutions.com/sitemap.xml) |
| [abatehospital.com/](Web%20backup%20file/abatehospital.com/) | 146 HTML | [Domain Index](Web%20backup%20file/abatehospital.com/Domain%20Index%20-%20abatehospital.com.md) | [sitemap.xml](Web%20backup%20file/abatehospital.com/sitemap.xml) |
| [abateas.com/](Web%20backup%20file/abateas.com/) | 122 HTML | [Domain Index](Web%20backup%20file/abateas.com/Domain%20Index%20-%20abateas.com.md) | [sitemap_index.xml](Web%20backup%20file/abateas.com/sitemap_index.xml) |

Each domain folder also holds the **referenced assets** (css / js / images / fonts) downloaded next to the pages, plus a downloaded asset report where available.

## 4 · Tools & references in this repo

- [Folder UI.html](Folder%20UI.html) — single-file folder browser with a searchable tree of every file in the repo (works best served, e.g. GitHub Pages; on GitHub it shows as source code)
- [DOMAIN-SETUP.md](DOMAIN-SETUP.md) — registrar, IP and DNS research for the Abate domains + exact GitHub Pages custom-domain records
- `.obsidian/` — vault config (incl. the *Abate Embed Viewer* plugin) — open the folder in Obsidian to get the full linked vault experience

## 5 · Vault layout at a glance

```
OD COURSE/
├── .obsidian/                     vault config + plugins
├── Master/                        2 master index files
├── Search Information/            16 research notes (01–16)
├── Web backup file/
│   ├── abateinstitutions.com/     180 pages + css/js/images/vendor/abate-admin assets
│   ├── abatehospital.com/         146 pages + referenced assets
│   └── abateas.com/               122 pages + wp-content/wp-includes/vendor assets
├── index.md                       this file
├── README.md                      repo orientation
├── DOMAIN-SETUP.md                domain / IP / DNS reference
└── Folder UI.html                 offline folder browser
```
