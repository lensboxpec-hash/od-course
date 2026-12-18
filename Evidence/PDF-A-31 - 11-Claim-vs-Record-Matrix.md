---
title: "11. Claim vs. Record Matrix"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk (verbatim)
tags: [evidence, pdf, verbatim, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-31 - 11-Claim-vs-Record-Matrix — 11. Claim vs. Record Matrix

> [!info] Verbatim extraction
> Extracted with `pdftotext` from **SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)**, uploaded by the researcher on 2026-12-18. Preserved as-is — nothing deleted or reworded (page headers/footers stripped). ≈ PDF pages 18–19.

11. Claim vs. Record Matrix
 # Claim (Where Made)                        What the Public Record Shows                    Grade
 1 “autonomous regulatory body based in      FOSC: Einzelunternehmen, owner Gataby            [A]
   Geneva… approved by the Government        Fauz (Dubai); no accreditation / SERI / SBFI /
   of Switzerland” (2901; FAQ 7443)          EHAA record
 2 “Rue de l’Athénée 24, Geneva” (contact    c/o Cofidest SA (a fiduciary); owner’s           [A]
   page 87)                                  domicile Dubai
 3 “internationally attested and universally No attestation record in FOSC; no regulator [A] /
   valid” (FAQ)                              citation                                         [C]
 4 “recognized and regulated in” 25          No citation; no Swiss record; unverified in all [A] /
   countries (FAQ)                           25                                               [C]
 5 “additional professional qualification…   Issuing entity is a sole proprietorship; no      [A]
   highest level” (7443)                     regulator involved
 6 2018: integrated BSc+MSc+OD at Al         2018 pages themselves; rewritten 2020 to         [A]
   Salama, $9,000                            $14,000
 7 “collaborated with Shone Global” (page    Zoho account                                     [A] +
   7753)                                      shoneimportexportpvtlimited ; Abate-            [B]
                                             linked Pvt Ltd
 8     Abate form offers “Integrated         Same virtualoffice10636 account as               [A]
       Optometry (BSc + OD)”                 SAIA OD form
 9     2026 brochure: “Indian Embassy        No Swiss record; brochure claim only             [A] /
       Attested Certificate”                                                                  [D]
 10    2026 brochure: “eligible to prescribe SAIA FAQ: “do not prescribe medicine”            [A]
       medicines”                            (contradiction)
 11    2026 convocation: “Dr. Fauz Gataby, Matches FOSC owner name + SAIA brand;              [A]
       Director of SAIA”                     Abate’s site
 12    Exam results: /results , /result → NXDOMAIN; no cert; TEST since 2024;                 [A]
        examresults.app                      placeholder JS
 13    “prestigious global institution” etc. 2022 home = today’s; WP 5.6 frozen; demo [A]
                                             content live
 14     saiaedu.co : OD $14,000 / BEM        Bahrain WLL CR 143046-1; “education              [A]
       $5,000                                consulting firm”
 15    “fee for the OD examination is $14000 Consistent with page; no payment records         [A]
       USD” (7443)                           public









## Cross-check with our live verification (2026-12-18)

This chunk matches and extends our independent checks:

| Check | PDF says | Our live finding (2026-12-18) |
| --- | --- | --- |
| Abate form account | `virtualoffice10636` serves Abate's AGIApplicationForm, GetOptometryCourseDetails1, GetCourseDetailsCommonFB, GetBArchCourseDetailsFB, GetInteriorDesignCourseDetailsFB | **Confirmed**: 78 pages of abateinstitutions.com + 3 pages of abatehospital.com embed `forms.zohopublic.com/virtualoffice10636/...` (9 distinct form URLs, incl. `AlSalamaInstituteofArchitectureOnlineApplicationFo`) — see [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]] |
| saiac.ch `od-apply` / `apply-now` | `virtualoffice10636` (OnlineApplicationFormOD, SAIAApplicationForm) | Matches the researcher's own browser-inspect observation — same Zoho account as Abate's forms |
| Bahrain front form | (PDF: saiaedu.co = same copy/fees) | **New**: saiaedu.co/doctor-of-optometry (fetched live) embeds `forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE` — the Bahrain front runs its **own** `saiaservices` account for the OD page |
| Zoho SalesIQ chat | — | Abate institutions + hospital share one SalesIQ org (identical widgetcode prefix `b53d029d0c6cc8b326208ae8ec29e156`); saiaedu.co uses a different widgetcode (`3673a6cd…`) |
