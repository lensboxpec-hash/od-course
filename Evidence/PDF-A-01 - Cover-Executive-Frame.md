---
title: "Cover & Executive Frame"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-01 - Cover-Executive-Frame — Cover & Executive Frame


INVESTIGATIVE DOSSIER · CONSOLIDATED SINGLE-DOCUMENT REPORT · V3.0
SAIA × Abate: Deep Fingerprint of the Doctor
of Optometry (OD) Programme
A self-contained, source-graded examination of the Swiss American International Academy (SAIA),
Abate AS / Al Salama Group, their shared admissions infrastructure, and the technical estate
behind the advertised “Doctor of Optometry” credential.
  COMPILED DATE                VERSION                      METHOD                        PRIMARY ENTITIES
  2026-12-18                   v3.0 Consolidated            Passive OSINT Only            SAIA · Shone · Abate
 $14,000                        1 Person                      1 Account                      25 Listed
 USD OD exam fee (up            Swiss sole                    Shared Zoho Forms              Countries claimed
 from $9,000 in 2018)           proprietorship; owner         hub                            “regulated”; 0 cited
                                in Dubai                      virtualoffice10636



  Scope: saiac.ch , result.saiac.ch , saiaedu.co , abateinstitutions.com , abateas.com ,
   abatehospital.com      , examresults.app ; Swiss commercial-register records behind “SAIA” and
  “Swiss Education Council”; Indian MCA records for the admissions intermediary; Zoho Forms accounts;
  public archives; DNS, TLS, and CT records.
  Method: Passive only — unauthenticated public GETs, public DNS/RDAP, public certificate transparency,
  public web archives, public registry mirrors, and public MCA aggregator pages (retrieved 2026-12-18).
  No logins, no writes, no exploit traffic. Every finding is graded and traceable to the Evidence Index (§14).
Evidence Grading Key
 Grade         Meaning
  [A]          Direct — saved response, live record, exact quote, or registry text inspected first-hand in this
               research.
  [B]          Corroborated — two independent sources agree.
  [C]          Inference — name match, pattern, or overlap; explicitly labelled, not stated as fact.
  [D]          Dead / Blocked / First-Pass — recorded for completeness, not relied upon.
Contents & Recommended Reading Order
2 min: §1 · 10 min: §1–§5 · 30 min: §1–§8 · Re-verify: §11–§15. Cross-references below are internal to this document.
§1 Executive Summary                                    2     §9 Master Timeline (2010–2026)                            15
§2 The Product — What “OD” Is                           4     §10 Open Questions Register (19 items)                    17
§3 The Parties & Registry Record                        5     §11 Claim vs. Record Matrix (15 claims)                   18
§4 Relationship — 7 Layers + Diagram                    9     §12 Verification Ledger & Gaps                            19
§5 The Zoho Forms Nexus                                10     §13 Technical Terms Reference                             20
§6 Domain & Infrastructure                             12     §14 Evidence Index & Primary URLs                         21
§7 Technical Fingerprint — saiac.ch                    13     §15 Appendix: Reproduction Commands                       22
§8 Fingerprint — abateinstitutions.com                 15          All cross-references are internal




## Cross-check with our live verification (2026-12-18)

This chunk matches and extends our independent checks:

| Check | PDF says | Our live finding (2026-12-18) |
| --- | --- | --- |
| Abate form account | `virtualoffice10636` serves Abate's AGIApplicationForm, GetOptometryCourseDetails1, GetCourseDetailsCommonFB, GetBArchCourseDetailsFB, GetInteriorDesignCourseDetailsFB | **Confirmed**: 78 pages of abateinstitutions.com + 3 pages of abatehospital.com embed `forms.zohopublic.com/virtualoffice10636/...` (9 distinct form URLs, incl. `AlSalamaInstituteofArchitectureOnlineApplicationFo`) — see [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]] |
| saiac.ch `od-apply` / `apply-now` | `virtualoffice10636` (OnlineApplicationFormOD, SAIAApplicationForm) | Matches the researcher's own browser-inspect observation — same Zoho account as Abate's forms |
| Bahrain front form | (PDF: saiaedu.co = same copy/fees) | **New**: saiaedu.co/doctor-of-optometry (fetched live) embeds `forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE` — the Bahrain front runs its **own** `saiaservices` account for the OD page |
| Zoho SalesIQ chat | — | Abate institutions + hospital share one SalesIQ org (identical widgetcode prefix `b53d029d0c6cc8b326208ae8ec29e156`); saiaedu.co uses a different widgetcode (`3673a6cd…`) |

## Connections — detective pass

- [[Evidence Master]] — the index that chunks this same v3.0 report into PDF-A-01 through PDF-A-35 and links every chunk back here.
- [[00 - START HERE - The Case in Ten Points]] — point 6 flags virtualoffice10636 as "the single strongest technical fingerprint in this vault"; point 3 covers the saiaedu.co CR 143046-1 mirror of copy and fees.
- [[01 - Same Operator - Cross-Domain Evidence]] — E2 counts 9 distinct Zoho Forms under virtualoffice10636 across 81 captured pages; E4 records the saiaservices formperma bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE iframe on saiaedu.co/doctor-of-optometry.
- [[19 - Forms Widgets and Tracker Fingerprints]] — the machine count behind the cover stat "1 Account": 78 abateinstitutions.com + 3 abatehospital.com pages embedding forms.zohopublic.com/virtualoffice10636 (9 forms incl. AlSalamaInstituteofArchitectureOnlineApplicationFo).
- [[19 - JavaScript Forms and Tracker Analysis]] — the identical SalesIQ widgetcode prefix b53d029d0c6cc8b326208ae8ec29e156 on institutions + hospital versus saiaedu.co's different 3673a6cd… widget.
- [[SAIA 02 - Optometry and Eye Care Programs]] — live saiaedu.co fee table matching this cover: OD $14,000 + $100 application, 3 attempts, under the CR 143046-1 footer, phone +973 3773 3916.
- [[PDF-A-02 - 1-Executive-Summary]] — carries the same headline numbers framed here: $14,000 (up from $9,000), a one-person Swiss proprietorship in Dubai, one shared Zoho account.
- [[PDF-A-31 - 11-Claim-vs-Record-Matrix]] — the §11 Claim-vs-Record matrix of 15 claims that this cover's reading order ("Re-verify: §11–§15") points to.
- [[PDF-B-01 - Front-Matter-Prologue]] — narrative prologue prints the identical stat band: $14,000 from $9,000 in 2018 · 1 person · 1 account · 25 nations.
- [[PDF-C-01 - Front-Matter-Cover-Stats-Reader-s-Guide]] — third cover variant on the same story ("One Four-Page Brochure. Four Countries. One $14,000 Secret").
