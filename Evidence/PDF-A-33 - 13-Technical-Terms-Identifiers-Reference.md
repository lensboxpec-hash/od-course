---
title: "13. Technical Terms & Identifiers Reference"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk (verbatim)
tags: [evidence, pdf, verbatim, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-33 - 13-Technical-Terms-Identifiers-Reference — 13. Technical Terms & Identifiers Reference

> [!info] Verbatim extraction
> Extracted with `pdftotext` from **SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)**, uploaded by the researcher on 2026-12-18. Preserved as-is — nothing deleted or reworded (page headers/footers stripped). ≈ PDF pages 20–21.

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

