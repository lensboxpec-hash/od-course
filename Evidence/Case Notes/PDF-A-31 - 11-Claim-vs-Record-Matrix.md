---
title: "11. Claim vs. Record Matrix"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-31 - 11-Claim-vs-Record-Matrix — 11. Claim vs. Record Matrix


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

## Connections — detective pass

- [[PDF-A-12 - 1-Why-is-a-regulatory-body-a-one-person-sole]] — row 1: the "autonomous regulatory body based in Geneva" claim vs the FOSC Einzelunternehmen owned by Gataby Fauz (Dubai)
- [[03 - The Address That Does Not Exist]] — row 2: rue de l'Athénée 24 is c/o Cofidest SA, a fiduciary mail-domicile, with no real Geneva footprint
- [[02 - Founder Location and Identity]] — the owner's civil domicile Dubai behind the Geneva claims of rows 1–2
- [[04 - Self Accreditation - The Council That Owns Itself]] — rows 1/5: no SERI/SBFI/EHAA record; the owner's second firm Swiss Education Council (CHE-203.529.203, 30.07.2025) carries accreditation wording
- [[PDF-A-26 - 15-Why-does-SAIA-s-FAQ-list-25-countries-whe]] — row 4: the 25-country recognition claim with zero citation
- [[PDF-A-19 - 8-Why-did-the-2018-OD-pages-name-Al-Salama-a]] — row 6: 2018 Al Salama pages at $9,000, rewritten 2020 to $14,000
- [[PDF-A-18 - 7-Why-was-SAIA-s-named-collaborator-Shone-Gl]] — row 7: the live "collaborated with Shone Global" page 7753 vs the dead shoneimportexportpvtlimited Zoho account
- [[PDF-A-15 - 4-Why-does-one-Zoho-Forms-account-virtualoff]] — row 8: Abate's admission forms share the virtualoffice10636 account with SAIA's OD form
- [[PDF-A-17 - 6-Why-does-Abate-s-AGIApplicationForm-2-837]] — row 8: AGIApplicationForm's 2,837-option list offering "Integrated Optometry (BSc + OD)"
- [[PDF-A-23 - 12-What-does-Indian-Embassy-Attested-Certifi]] — row 9: 2026 brochure "Indian Embassy Attested Certificate" with no Swiss record
- [[PDF-A-24 - 13-Why-does-Abate-s-brochure-say-ODs-may-pre]] — row 10: brochure "eligible to prescribe medicines" vs SAIA FAQ "do not prescribe medicine"
- [[PDF-A-29 - 18-Why-are-2026-OD-BEM-degrees-conferred-at]] — row 11: convocation "Dr. Fauz Gataby, Director of SAIA" matches the FOSC owner name on Abate's site
- [[PDF-A-27 - 16-Why-has-the-exam-results-pipeline-never-w]] — row 12: /results, /result and examresults.app NXDOMAIN; TEST placeholder since 2024
- [[PDF-A-28 - 17-Why-has-saiac-ch-been-frozen-on-WP-5-6-Wo]] — row 13: WP 5.6 / Woo 4.8.0 / Eduma 3.5.2 frozen since 2020 with live demo content
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — row 14: saiaedu.co OD $14,000 / BEM $5,000 on Bahrain WLL CR 143046-1 "education consulting firm"
- [[05 - OD Degree - Who Actually Awards It]] — row 15: the $14,000 OD examination fee charged by the sole proprietorship that also awards the degree
- [[Search Information/saiac/SAIA 07 - Linked Domains and Partners]] — saiaedu.co fee schedule: OD exam $14,000 + $100 application; BEM $5,000
- [[PDF-B-07 - Chapter-6-Claims-vs-Reality-Key-Timeline-201]] — the story edition's parallel claims-vs-reality table (prescribe contradiction, 25 countries)
- [[01 - Same Operator - Cross-Domain Evidence]] — the same-operator evidence (shared virtualoffice10636/saiaservices accounts, CR 143046-1 as 45% associate) beneath rows 7/8/14
