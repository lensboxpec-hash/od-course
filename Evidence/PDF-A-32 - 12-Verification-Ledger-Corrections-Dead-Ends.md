---
title: "12. Verification Ledger — Corrections & Dead Ends"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-32 - 12-Verification-Ledger-Corrections-Dead-Ends — 12. Verification Ledger — Corrections & Dead Ends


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


## Verification pass — 19 December 2026 (second sweep)

Probes run live from the research sandbox (curl, raw HTTP):

- examresults.app — **could not resolve host** (curl exit 6, DNS failure). The NXDOMAIN verdict is re-confirmed live.
- result.saiac.ch — HTTP **202** with a SiteGround CAPTCHA challenge (`/.well-known/sgcaptcha/` meta-refresh) served from **35.213.184.30**, the same SiteGround IP as saiac.ch. The results host is alive but entirely CAPTCHA-walled; no public results content observed in 2026.
- saiac.ch/?p=8072 (the results placeholder created 2025-03-11) — HTTP **202**, same sgcaptcha wall. Its content cannot be inspected from here; by last fetched copy it remains an unfilled placeholder.
- saiac.ch/doctor-of-optometry — HTTP **202**, same challenge (187 bytes, empty). A Google index snippet for this URL reads "The fee for the OD examination is $14000 USD … awarded by Swiss American International Academy (SAIA- Switzerland)". The snippet is index-level evidence only; the live page cannot be inspected, and no archived copy is reachable (web.archive.org blocked by the sandbox egress filter; Memento and archive.ph time out). The fee-on-saiac.ch question stays **snippet-level, unconfirmed** — see [[SAIA 02 - Optometry and Eye Care Programs]].
- Swiss registry — Zefix serves a JavaScript-only search ("0 of 0" results without JS); uid.admin.ch returns "Error Page (Permission denied)" for both CHE-395.785.140 and CHE-203.529.203. The registration dates remain unverifiable from this sandbox; the ledger keeps them source-tagged, not confirmed.

Net effect: the dead-end verdict on the exam-results pipeline is **strengthened** (three independent live probes — walled or unresolvable); the fee-display question is **narrowed** (saiac.ch is CAPTCHA-walled, so "not found" must not be upgraded to "never shown"); the Swiss registration dates stay **open**.


## Connections — detective pass

- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — source of the corrected rows: WP 5.6 CVE-2021-29447 (fixed 5.7.1), WPBakery CVE-2024-5709, /results 17 + /result 14 links (rid 0–16 minus 3), Zoho pages 7443/7831, plugin WAF 403s
- [[PDF-A-07 - 6-Domain-Infrastructure-Familiarity]] — the bucket split: apex host-header 8441280b… vs www 301 6b7412fb…; wc/store endpoint checks
- [[10 - Infrastructure and Domain Fingerprints]] — mirrors the same ledger: CVE table, SiteGround WAF + sg-captcha PoW, examresults.app NXDOMAIN, Abate Hostinger box marked first-pass [D]
- [[04 - Self Accreditation - The Council That Owns Itself]] — the SEC entry-date split: HR 30.07.2025 vs SHAB Neueintragung 05.08.2025 for CHE-203.529.203
- [[02 - Founder Location and Identity]] — first-pass items anchored there: Biel CH-073.1.017.365-2 inactive 26.04.2021; DIAC Block 12 phone 97144385548
- [[03 - The Address That Does Not Exist]] — DIAC Block 12 - Office 304, the Dubai counter-anchor for the owner's real operations
- [[Search Information/saiac/SAIA 09 - People Directory]] — Swiss Education Council 30.07.2025/05.08.2025 dates and the Samsudeen/Samsudheen spelling variance
- [[PDF-B-08 - Chapter-7-Unanswered-Questions-Public-Source]] — transliteration flag: Samsudheen/Muhammad Kutty (2026 article) vs Samsudeen/Mohammed Kutty (MCA filings)
- [[PDF-A-02 - 1-Executive-Summary]] — the convocation article's "Dr. Adv. Samsudheen and Co-Chairman Er. Muhammad Kutty" spellings feeding the variance
- [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] — rekvi.app CHE-001.203.537 discarded [D]; help.ch FOSC mirror cross-checked against locaris/swissyp/onlineinfo
- [[PDF-C-18 - CHAPTER-XVI-S-TA-NDARDS-AMP-LIMITS]] — standards chapter records the same discarded rekvi.app CHE-001.203.537 identifier
- [[Web backup file/saiac.ch/Domain Index - saiac.ch]] — crt.sh unavailable; certspotter CT and host-header 8441280b0c35cbc1147f8ba998a563a7 recorded live
- [[09 - Sources and Archive URLs]] — Wayback side: 2022-02-09 home snapshot text-match and the archive-unreachable status for saiac.ch
- [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]] — the virtualoffice10636/saiaservices inventory behind the "owners not published" gap
- [[PDF-A-21 - 10-Why-is-SAIA-s-sole-WP-author-mohammed-shi]] — the Mohammed/Muhammad author-name variance family the ledger records rather than smooths
