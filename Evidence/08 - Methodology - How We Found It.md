---
title: "Methodology — How We Found It"
tags: [evidence, methodology, reproducible]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# 08 — Methodology: How We Found It

This note explains the detective pipeline, with the real commands used. Everything is reproducible; scripts live in the repo's `scripts/` directory.

## 1. The pipeline in one line
search snippets → registry lookups (Swiss UID, Bahrain CR, India MCA/BSE) → full-site crawl backup (448 pages) → **code-level inspection of the backups** → live probes of the non-blocked domains → cross-check against the researcher's PDF dossier → evidence notes with per-claim sources.

## 2. The shared Zoho account (the core find)

> [!evidence] Extract every embedded Zoho Forms URL from the 448-page backup
> highlight: virtualoffice10636
> ```
> grep -rPoh "forms\.zohopublic\.com/virtualoffice10636/form/[A-Za-z0-9_]+/formperma/[A-Za-z0-9_-]{6,30}" "Web backup file" | sort | uniq -c | sort -rn
> ```
> **What it means:** 81 captured Abate pages embed forms from ONE Zoho account whose username — `virtualoffice10636` — is baked into every URL. This is what the researcher saw in browser inspect; the backup made it countable (9 distinct forms, see §1 of [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]]).

> [!evidence] Then test the SAIA side on the one SAIA domain that is not blocked
> highlight: saiaservices
> ```
> curl -sL https://www.saiaedu.co/doctor-of-optometry | grep -oE "forms\.zohopublic[^\"]*"
> # → https://forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE
> ```
> **What it means:** the Bahrain front uses its own `saiaservices` account for the OD page — while the Swiss main site's apply pages use `virtualoffice10636` (per the dossier's live captures, [[PDF-A-06 chunk]]). Three accounts now map the intake plumbing: `virtualoffice10636`, `saiaservices`, `shoneimportexportpvtlimited`.

## 3. Chat-widget fingerprints

> [!evidence] SalesIQ widgetcodes per site
> highlight: b53d029d0c6cc8b326208ae8ec29e156
> ```
> grep -rhoE "widgetcode[: ]*\"?siq?[A-Za-z0-9]{16,}" "Web backup file" | sort -u
> ```
> **What it means:** abateinstitutions.com and abatehospital.com share one SalesIQ org (identical 36-char code prefix `b53d029d…`, two widgets); saiaedu.co runs a different org (`3673a6cd…`). Same-network chat vs separate chat — recorded as found, not assumed.

## 4. Registry chain
Swiss UID register (uid.admin.ch) for CHE-395.785.140 / CHE-315.025.246 / CHE-203.529.203; Bahrain open.cr for CR 143046-1 (timeout from this sandbox — recorded honestly); India MCA snippets for CIN L65990TZ1991PLC029162, LLPIN AAC-0797, CIN U51900KL2010PTC025488; BSE filings for the Feb 2025 share swap (73,787,128 shares, EGM 05.02.2025).

## 5. Domain truth (RDAP + DNS)

> [!evidence] Registration dates straight from the registries
> highlight: 2018-04-30
> ```
> curl -s https://rdap.nic.ch/domain/saiac.ch | jq -r '.events[] | "\(.eventAction) \(.eventDate)"'
> dig +short NS abateinstitutions.com   # → NS1/NS2.DNS-PARKING.COM (Hostinger)
> dig +short A saiac.ch                 # → 35.213.184.30 (SiteGround on Google Cloud)
> ```
> **What it means:** saiac.ch was registered 2018-04-30 — 3½ years AFTER the Swiss registry entry (03.12.2014) — and the earliest WordPress pages carry 2015 demo content. Dates are pulled from RDAP, not guessed.

## 6. The corpus
- Crawl backups: `Web backup file/` — 448 HTML pages across abateas.com, abateinstitutions.com, abatehospital.com (+ 69 vendor JS files), plus per-site asset/domain index notes.
- Researcher PDFs: `upload/SAIAAbateODReportFormatted.pdf` (23 pp, technical) and `upload/BehindTheDrTitleSAIAAbateStoryReport.pdf` (9 pp, story) — ingested verbatim into this folder by `scripts/chunk_pdfs.py` (pdftotext → chunk per section, nothing deleted; see [[Evidence Master]]).

## 7. Limits (stated plainly)
- saiac.ch serves a SiteGround challenge to all automated access — its code layer is known via the researcher's captures in the PDFs, not our own fetches.
- archive.org is unreachable from this sandbox (connection refused/timeout, verified repeatedly) — Wayback status for saiac.ch stays unknown here; the PDFs carry the archive-derived facts.
- Web-search API hit 429 rate limits during part of the session; agents recorded those as transport failures, never as "no results".
- Zoho does not publish account ownership — the account-name links are structural evidence, not ownership certificates.

## 8. Reproduce it
`scripts/js_analysis.py` (tracker/forms/meta extraction → `work/js_analysis.json`), `scripts/chunk_pdfs.py` (this folder), `scripts/extract_people.py` (91 people from the backups), `scripts/restructure_si.py`, `scripts/build_folder_ui_v3.py` (the viewer you are using). Run order and outputs are documented in each file header.
