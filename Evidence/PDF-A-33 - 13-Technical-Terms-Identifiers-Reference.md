---
title: "13. Technical Terms & Identifiers Reference"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-33 - 13-Technical-Terms-Identifiers-Reference — 13. Technical Terms & Identifiers Reference


13. Technical Terms & Identifiers Reference
Plain-English definitions of the registry, academic, and technical terms referenced in this report so both
general and technical readers can follow every finding accurately.





 Einzelunternehmen (Swiss Sole Proprietorship)        FOSC / SHAB
 A one-person business owned directly by a single     Switzerland’s official commercial gazette (French:
 individual (Titulaire), with no separate corporate   Feuille officielle suisse du commerce; German:
 board or share capital.                              Schweizerisches Handelsamtsblatt).
 CHE / UID & CIN / DIN                                Société Fiduciaire / W.L.L
  CHE-xxx.xxx.xxx is a Swiss business UID. In         A Swiss fiduciary firm providing bookkeeping, tax,
 India, CIN is a Corporate Identity Number (MCA)      and mail-domicile services. W.L.L is a Bahrain
 and DIN is a Director Identification Number.         “With Limited Liability” company.
 SERI / SBFI / EHAA                                   OSCE & Viva
 Swiss federal bodies overseeing higher education     Practical clinical assessment formats: Objective
 and accreditation referenced by the report as        Structured Clinical Examination (OSCE) and oral
 absent from SAIA’s commercial-register record.       examination (viva).
 NXDOMAIN & DoH                                       RDAP & CT (Certificate Transparency)
 DNS response meaning “Non-Existent Domain”           RDAP    queries public domain registration/expiry
 (the domain does not resolve on the internet).       dates. CT logs publicly record every TLS/SSL
  DoH is DNS over HTTPS.                              certificate issued for a domain.
 PoW Wall ( sg-captcha ) & WAF                        REST API ( /wp-json/ )
 SiteGround’s Proof-of-Work challenge requiring a     WordPress’s built-in structured data interface;
 browser/script to solve a SHA-1 puzzle before        when left open, it exposes public pages, posts,
 loading pages. A WAF (Web Application Firewall)      media metadata, users, and WooCommerce
 blocks sensitive paths (HTTP 403).                   products in JSON.
 CVE, CVSS & EOL                                      Host-Header Bucket & SPF / DMARC
  CVE identifies a known software vulnerability;      An edge-server routing group seen in response
  CVSS  scores its severity (0–10); EOL means         headers. SPF and DMARC are DNS records that
 End-of-Life (no longer receiving security            control authorized email senders ( p=none only
 patches).                                            monitors).


## Connections — detective pass

- [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] — applies Einzelunternehmen / FOSC / SHAB / CHE-UID to SAIA's CHE-395.785.140 record and discards rekvi's "Aktiengesellschaft" CHE-001.203.537
- [[PDF-A-12 - 1-Why-is-a-regulatory-body-a-one-person-sole]] — the Einzelunternehmen entry is the crux: a one-person business posing as a regulatory body
- [[Search Information/abate/17 - People Directory (OSINT)]] — DIN term in the wild: Kizhisseri Mohamed Asharaf (DIN 02770432) among the Shone/SAIA-linked people
- [[PDF-C-06 - CHAPTER-IV-THE-HUMAN-NETWORK]] — DIN numbers mapped: Shone Softech LLP partners Samsudeen DIN 01812828 + Asharaf DIN 02770432
- [[Search Information/abate/18 - Registration and Legal Entities Map]] — CIN term: Shone Import & Exports (now Salamath) CIN U51900KL2010PTC025488
- [[Search Information/saiac/SAIA 07 - Linked Domains and Partners]] — W.L.L term: SAIA Educational Support Services W.L.L, Bahrain CR 143046-1, Manama
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — the Manama W.L.L front that the glossary's W.L.L definition explains
- [[04 - Self Accreditation - The Council That Owns Itself]] — SERI/SBFI absent from SAIA's register record; accreditation wording sits in the owner's second one-person firm
- [[PDF-A-27 - 16-Why-has-the-exam-results-pipeline-never-w]] — NXDOMAIN exemplar: examresults.app does not resolve
- [[10 - Infrastructure and Domain Fingerprints]] — RDAP (saiac.ch registered 2018-04-30), CT, SPF include:secureserver.net and SiteGround sg-captcha PoW all instantiate the glossary terms
- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — REST /wp-json census and CVE/CVSS rows (WP 5.6) behind the definitions
- [[PDF-A-28 - 17-Why-has-saiac-ch-been-frozen-on-WP-5-6-Wo]] — EOL in practice: WP 5.6 / Woo 4.8.0 / Eduma 3.5.2 frozen since 2020
- [[PDF-A-03 - 2-The-Product-What-OD-Is-in-This-Complex]] — OSCE & viva are parts 2–3 of the OD exam (MCQ/BlackBoard, OSCE, viva)
- [[Search Information/saiac/SAIA 04 - Activity Channels and Social Media]] — WooCommerce in the wild: courses sold as shop products with GBP prices, likely demo store
- [[03 - The Address That Does Not Exist]] — Société Fiduciaire: Cofidest SA supplies the rue de l'Athénée 24 mail-domicile
- [[Web backup file/saiac.ch/Domain Index - saiac.ch]] — host-header 8441280b… bucket and sg-captcha challenge headers captured live
