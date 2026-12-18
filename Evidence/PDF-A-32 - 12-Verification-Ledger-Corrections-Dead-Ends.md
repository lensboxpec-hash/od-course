---
title: "12. Verification Ledger — Corrections & Dead Ends"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk (verbatim)
tags: [evidence, pdf, verbatim, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-32 - 12-Verification-Ledger-Corrections-Dead-Ends — 12. Verification Ledger — Corrections & Dead Ends

> [!info] Verbatim extraction
> Extracted with `pdftotext` from **SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)**, uploaded by the researcher on 2026-12-18. Preserved as-is — nothing deleted or reworded (page headers/footers stripped). ≈ PDF pages 19–20.

12. Verification Ledger — Corrections & Dead Ends
12.1 Corrections Applied During Verification (2026-12-17/18)
 Item                               Earlier Value (Was)       Corrected Value (Now)
 REST posts count                   4                         3 (4th sitemap URL is /blog page)
 wc/store/categories                200                       404 (only wc/store/cart is 200)
 “?ver=5.6 assets”                  claimed                   Not in HTML — removed
 Wayback home snapshots             2022-02-09 + 2024-12-14   Also 2024-12-17
 SEC entry date                     “registered 05.08.2025”   HR entry 30.07.2025; SHAB 05.08.2025
  www.saiac.ch bucket               “same as apex”            www 301 = 6b7412fb… ; apex =
                                                               8441280b…
 CVE-2021-29447 fixed ver.          5.7.0?                    Fixed 5.7.1 (5.6–5.7 affected)
 WPBakery CVE                       absent                    CVE-2024-5709 added (≤7.7, fixed 7.8)
 Results link counts                17 & 14                   17 + 14 links; rid set 0–16 minus 3
 “1–2 employees” / EPSS             claimed                   Dropped ( espritdegeneve 404 /
                                                              unverified)
 DIAC / Biel / LinkedIn             asserted                  Moved to gaps as first-pass-only
 Embeds on saiac.ch                 “home-page form”          Only pages 7944, 7604, 8044, 7443, 7831
  help.ch slug                       -gencve                   -geneve

12.2 Gaps & Limits (What Is Not Verified)
   CT via crt.sh : Unavailable (502/404); sourced from certspotter + live TLS handshake.
    examresults.app       returns [] .
   Plugin readmes & directory listings: Blocked by SiteGround WAF (403); exact versions for Events
   Manager, Sensei, miniOrange, Instagram Feed unknown.
   Protected WP endpoints: Revisions, autosaves, and edit-context return 401 — the real Google Apps
   Script URL (if any) sits behind them or was never written.
   Dead / 404 records: examresults.app (NXDOMAIN; RDAP 302/404); rekvi.app conflicting AG
   record ( CHE-001.203.537 , 404, discarded).
   First-pass items not re-verified: DIAC Dubai address/phone; Biel entity ( CH-073.1.017.365-2 );
   LinkedIn snippets; Abate Hostinger origin/PHP/MariaDB/ error_log details.
   Non-public ownership: Zoho account owners ( virtualoffice10636 , saiaservices ) are not
   published; Wayback has no capture of the Zoho forms.
   Registry APIs: moneyhouse / openfirm / swiss-companies / zefix API blocked or 403; quotes
   drawn from help.ch FOSC mirror, cross-checked against locaris / swissyp / onlineinfo. Legal-name
   spelling variance (Samsudeen vs Samsudheen; Mohammed vs Muhammad) is recorded rather than
   smoothed over.


## Cross-check with our live verification (2026-12-18)

This chunk matches and extends our independent checks:

| Check | PDF says | Our live finding (2026-12-18) |
| --- | --- | --- |
| Abate form account | `virtualoffice10636` serves Abate's AGIApplicationForm, GetOptometryCourseDetails1, GetCourseDetailsCommonFB, GetBArchCourseDetailsFB, GetInteriorDesignCourseDetailsFB | **Confirmed**: 78 pages of abateinstitutions.com + 3 pages of abatehospital.com embed `forms.zohopublic.com/virtualoffice10636/...` (9 distinct form URLs, incl. `AlSalamaInstituteofArchitectureOnlineApplicationFo`) — see [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]] |
| saiac.ch `od-apply` / `apply-now` | `virtualoffice10636` (OnlineApplicationFormOD, SAIAApplicationForm) | Matches the researcher's own browser-inspect observation — same Zoho account as Abate's forms |
| Bahrain front form | (PDF: saiaedu.co = same copy/fees) | **New**: saiaedu.co/doctor-of-optometry (fetched live) embeds `forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE` — the Bahrain front runs its **own** `saiaservices` account for the OD page |
| Zoho SalesIQ chat | — | Abate institutions + hospital share one SalesIQ org (identical widgetcode prefix `b53d029d0c6cc8b326208ae8ec29e156`); saiaedu.co uses a different widgetcode (`3673a6cd…`) |
