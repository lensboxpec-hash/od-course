---
title: "14. Evidence Index & Primary URLs"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-34 - 14-Evidence-Index-Primary-URLs — 14. Evidence Index & Primary URLs


14. Evidence Index & Primary URLs
All artifacts saved under work/ (the saiac/ research directory) unless noted; filenames match the
raw dumps:
 Saved Artifact                         Contents
  pages_full.json                       25 full WP page rows incl. rendered content (Zoho mapping, fee
                                        history, 2018 text)
  sitemaps.json + sm/ , site.html       Sitemap index + 17 child sitemaps; 67,910 B home dump
  verify/helpch2.html , _sec ,          FOSC text for CHE-395.785.140, SEC Fribourg, and Cofidest SA
 _cof
 verify/rdap_saiac2.json          ,        RDAP dumps for saiac.ch and abateinstitutions.com
 rdap_abate3.json







 Saved Artifact                                            Contents
 verify/cs_all.json            ,                           Certspotter CT for saiac.ch (4 names) and
 cs_exam.json                                               examresults.app ( [] )
 verify/types..p8072.json                      ,           REST census dumps (pages, posts, media 1–3, users, cats, tags,
 t6_home.html                                              search) & PoW pages
 z_virtualoffice10636_.html                        ,       13 SAIA/Abate forms under virtualoffice10636
 z2_.html

 z2_saiaservices_ProjectResubmis                           saiaservices     revaluation form
 sion.html

 z_shoneimportexportpvtlimited_C                           Dead Shone form (Zoho “Page not found”)
 ourseApplicationForm.html

 ab_   (dozens),
             abateas_4074.json                         ,   abateinstitutions.com       dumps (incl. 2026 PDF) & 2026
 abate_conv.html                                           convocation article
 se_.html        (8 files)                                  saiaedu.co live pages

 verify/shone_et.html                  ,                   MCA records via Economic Times + ZaubaCorp notes (webfetch
 shone_mca_notes.md                                        2026-12-18)
 verify/wb_saiac.txt               ,                       Wayback CDX dumps & text-diff captures
                       ,
 wb_result.txt wb_home_*

             ,
 sgget.py solve.py             , jar.txt ,                 SiteGround PoW fetch tool + cookie jars
 result_jar.txt

 METHODOLOGY.md            , REPORT_V2.md                  Reusable playbook; earlier v2.1 dossier superseded by this
                                                           report
Primary Public URLs
   https://help.ch/firma/CHE-395.785.140/swiss-american-international-academy-f-
   gataby-geneve
   https://help.ch/firma/CHE-203.529.203/swiss-education-council-f-gataby-villars-sur-
   glane
   https://help.ch/firma/CHE-112.235.852/cofidest-sa-geneve
   https://www.saiaedu.co/doctor-of-optometry (also /contact , /about-us )
   https://saiac.ch/wp-json/wp/v2/pages/7443 (and 7654, 7652, 7753, 7944, 7604, 8044, 8072)
   https://abateinstitutions.com/images/doctor-of-optometry-course-brochure-2026.pdf
   https://abateas.com/abate-group-of-institutions-annual-convocation-2026/                                     (REST: /wp-
   json/wp/v2/posts/4074                   )
   https://economictimes.indiatimes.com/company/shone-import-and-exports-private-
   limited/U51900KL2010PTC025488
   https://www.zaubacorp.com/SALAMATH-IMPORT-AND-EXPORTS-PRIVATE-LIMITED-
   U51900KL2010PTC025488


## Cross-check with our live verification (2026-12-18)

This chunk matches and extends our independent checks:

| Check | PDF says | Our live finding (2026-12-18) |
| --- | --- | --- |
| Abate form account | `virtualoffice10636` serves Abate's AGIApplicationForm, GetOptometryCourseDetails1, GetCourseDetailsCommonFB, GetBArchCourseDetailsFB, GetInteriorDesignCourseDetailsFB | **Confirmed**: 78 pages of abateinstitutions.com + 3 pages of abatehospital.com embed `forms.zohopublic.com/virtualoffice10636/...` (9 distinct form URLs, incl. `AlSalamaInstituteofArchitectureOnlineApplicationFo`) — see [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]] |
| saiac.ch `od-apply` / `apply-now` | `virtualoffice10636` (OnlineApplicationFormOD, SAIAApplicationForm) | Matches the researcher's own browser-inspect observation — same Zoho account as Abate's forms |
| Bahrain front form | (PDF: saiaedu.co = same copy/fees) | **New**: saiaedu.co/doctor-of-optometry (fetched live) embeds `forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE` — the Bahrain front runs its **own** `saiaservices` account for the OD page |
| Zoho SalesIQ chat | — | Abate institutions + hospital share one SalesIQ org (identical widgetcode prefix `b53d029d0c6cc8b326208ae8ec29e156`); saiaedu.co uses a different widgetcode (`3673a6cd…`) |


## Cross-check with our live verification (2026-12-18)

The live Swiss UID register (uid.admin.ch, checked 2026-12-18) confirms the PDF's FOSC record: sole proprietorship "Swiss American International Academy, F. Gataby", UID CHE-395.785.140, active, c/o Cofidest SA, rue de l'Athénée 24, 1206 Genève, no VAT. Our registry sweep adds two more Gataby ventures: "Ecole Hôtelière Helvétique F. Gataby" (UID CHE-315.025.246, rue Marignac 6) and "Swiss Education Council - F. Gataby" (CHE-203.529.203, Villars-sur-Glâne, registered 30.07.2025) — see [[Evidence/04 - Self Accreditation - The Council That Owns Itself]].

## Connections — detective pass

- [[03 - The Address That Does Not Exist]] — helpch_cof.html: Cofidest SA (CHE-112.235.852), the fiduciary behind rue de l'Athénée 24
- [[04 - Self Accreditation - The Council That Owns Itself]] — help.ch record CHE-203.529.203 (Swiss Education Council, Villars-sur-Glâne, 30.07.2025) and the appended uid.admin.ch cross-check
- [[Search Information/saiac/SAIA 09 - People Directory]] — the registry sweep adds Ecole Hôtelière Helvétique F. Gataby (CHE-315.025.246, rue Marignac 6)
- [[06 - The Middlemen - Shone and Mentegoz]] — economictimes/zaubacorp MCA records for CIN U51900KL2010PTC025488 (Shone → Salamath)
- [[Search Information/abate/18 - Registration and Legal Entities Map]] — the same CIN mapped across the legal-entities tree
- [[PDF-A-30 - 19-Why-does-the-Shone-form-return-404-while]] — artifact z_shoneimportexportpvtlimited_CourseApplicationForm.html is the dead Shone form ("Page not found")
- [[PDF-A-29 - 18-Why-are-2026-OD-BEM-degrees-conferred-at]] — abate_conv.html + abateas_4074.json are the dumps behind the 2026 convocation finding
- [[PDF-A-27 - 16-Why-has-the-exam-results-pipeline-never-w]] — cs_exam.json: certspotter CT for examresults.app returns []
- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — pages_full.json (25 WP rows: Zoho mapping, fee history, 2018 text) and the 13-form virtualoffice10636 dumps feed its fingerprint
- [[PDF-A-09 - 8-Technical-Fingerprint-abateinstitutions-co]] — rdap_abate3.json: Hostinger NS and the abateas.com REST post 4074
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — saiaedu.co/doctor-of-optometry (plus /contact, /about-us) is the Bahrain-front primary URL set
- [[09 - Sources and Archive URLs]] — companion archive list: wb_saiac.txt / wb_home_* CDX dumps and the 2022-02-09 home snapshot text-match
- [[PDF-A-35 - 15-Appendix-Reproduction-Commands]] — the commands that generated every artifact indexed in this section
