---
title: SAIA Linked Domains and Partners
tags:
  - saia
  - domains
  - partners
  - saiaedu
created: 2026-12-18
updated: 2026-12-18
---
# SAIA 07 — Linked Domains and Partners

← Back to [[SAIA Search Info Master]]

Research date: 2026-12-18. saiac.ch itself is CAPTCHA-blocked (not fetched); all other domains were fetched or dug directly.

## 1. Linked domains table

| Domain | Relationship to SAIA | Evidence URL | DNS / hosting notes (self-dug, 2026-12-18) |
|---|---|---|---|
| saiac.ch | SAIA itself — Swiss American International Academy, Geneva sole proprietorship UID CHE-395.785.140, owner F. (Fauz) Gataby | project master notes | A 35.213.184.30; NS ns1/ns2.siteground.net (SiteGround); Google Workspace MX, SPF incl. secureserver.net. CAPTCHA-blocked. |
| www.saiaedu.co | Sales/agency arm: "SAIA Educational Support Services W.L.L", Bahrain CR 143046-1, Manama. OD and BEM pages state degrees are "awarded by the Swiss American International Academy (SAIA)" | https://www.saiaedu.co/doctor-of-optometry , https://www.saiaedu.co/bachelor-of-eye-care-management | NS ns37/ns38.domaincontrol.com (GoDaddy); apex A 15.197.225.128 / 3.33.251.168 (AWS Global Accelerator forwarding range); www = CNAME zhs.zohosites.com → 136.143.189.12 (Zoho Sites); TXT "zoho-verification=Q9NR0K3MU5..."; **no MX** (mail is info@saiaedu.co displayed but no MX record exists). |
| saiaedu.co (apex) | 301 redirect → https://www.saiaedu.co/ | curl test | Same GoDaddy NS; parked/forwarded via AWS Global Accelerator IPs. |
| shoneglobal.com | Candidate — "Shone Global" is SAIA's marketing collaborator per saiaced/ch partner page. **Domain does not resolve** | https://saiac.ch/business-collaborative-partner (snippet via web search; site blocked) | dig A/NS: no records. |
| shonesoftech.com | Candidate for Shone Softech LLP (Kozhikode, Kerala marketing/IT firm). **Domain does not resolve** | LinkedIn snippet https://ae.linkedin.com/in/mohammed-shibili | dig A/NS: no records. |
| lsm.ch | NOT Lincoln School of Management — wildcard Novatrend parking host (TLS cert lists *.3dprinting.ch etc., ERR_TLS_CERT_ALTNAME_INVALID). Excluded | direct probe | A 46.232.176.149; NS ns149/ns150.tophost.ch. |
| ehh.ch / ehhgeneve.ch / ehh-edu.ch / ecole-hoteliere-helvetique.ch | Candidate domains for Ecole Hôtelière Helvétique (Gataby 2016 venture). **None resolve; official site not found** | direct probes | no records. |

No other linked domains surfaced in searches for "saiaedu.co", "SAIA Educational Support Services", or Shone. Notably, saiaedu.co pages contain **zero outbound links** to saiac.ch or any other domain — the SAIA connection is textual only.

## 2. saiaedu.co deep dive

- Sitemap: robots.txt is bare ("User-agent: *"); sitemap index → /sitemap-cms.xml, lastmod 2026-11-28, **13 URLs** (fetched directly): `/`, `/subjects`, `/about-us`, `/contact`, `/courses`, `/collaborative-partner`, `/doctor-of-optometry`, `/bachelor-of-eye-care-management`, `/bachelor-in-software-engineering-and-management`, `/b-sc-interior-design`, `/ms-ophthalmology`, `/do-ophthalmology`, `/offline-bank-transfer`. Most page lastmods are 2021-04.
- Platform: Zoho Sites template (www CNAME zhs.zohosites.com). Homepage and `/subjects` still contain **unedited template filler** ("This is a great place to let your visitors know who you are") and fake demo tutors ("Billy Fuller", "Jack Gutierrez", "Learn Spanish $21") — https://www.saiaedu.co/subjects
- Identity: footer on every page — "SAIA Education Support Services W.L.L © 2020", CR: 143046-1, Office 235, Building 479, Road 329, Block 302, Manama, Kingdom of Bahrain; phone +973 3773 3916; info@saiaedu.co (https://www.saiaedu.co/contact)
- About page reads as an education **consulting/testing agency** ("providing educational testing services... facilitating student exchange programs") and never mentions Switzerland — https://www.saiaedu.co/about-us
- Degrees "awarded by Swiss American International Academy (SAIA)" (exact wording on OD and BEM pages):
  - Doctor of Optometry (O.D.): exam fee **$14,000 USD** + $100 application + $100 per re-attempt (up to 3 attempts per registration); requires BSc/MSc Optometry "approved by the SAIA" and 4 yrs post-BSc or 2 yrs residency at an "approved SAIA training centre" — https://www.saiaedu.co/doctor-of-optometry
  - Bachelor in Eye Care Management (BEM): 3-year degree, fee **$5,000 USD** + $100 application — https://www.saiaedu.co/bachelor-of-eye-care-management
  - Bachelor in Software Engineering & Management: fee **$5,000 USD** (https://www.saiaedu.co/bachelor-in-software-engineering-and-management); MS Ophthalmology: fee "Contact Us" (https://www.saiaedu.co/ms-ophthalmology); DO Ophthalmology page has no fee text captured (https://www.saiaedu.co/do-ophthalmology).
- Fees route to a **State Bank of India OBU (offshore banking unit) account in Bahrain**: a/c name SAIA EDUCATIONAL SUPPORT SERVICES W.L.L, a/c no. 02701857920001, SWIFT SBINBHBMFCB — https://www.saiaedu.co/offline-bank-transfer
- Smoking gun of the supply chain: `/b-sc-interior-design` is copy-pasted from an Indian college — "we – **Al Salama Eye Research Foundation** started a new course to create Best Interior Designers... three year of B.Sc. (Interior Design)", with a Part I Tamil/Hindi/French semester structure and "University Examinations" (Indian syllabus) — https://www.saiaedu.co/b-sc-interior-design
- `/collaborative-partner` recruits "training partners" who then market/deliver SAIA programs — https://www.saiaedu.co/collaborative-partner

## 3. Corporate ownership chain (new finding, beyond Bahrain CR)

**SAIA Educational Support Services WLL is a 45% associate of a BSE-listed Indian company.**

- Abate AS Industries Ltd (formerly Trijal Industries Ltd), BSE 531658, CIN L65990TZ1991PLC029162, Coimbatore, Tamil Nadu; classified "Hospitals & Medical Services". Its Director's Report lists "three (3) Subsidiary Companies and one (1) Associate Company" with the associate = "M/s. SAIA Educational Support Services WLL (Incorporated in Bahrain)" — https://www.rlpsecurities.com/Fundamental.aspx?pagename=dirrpt&reptype=DIR&companycode=14060447.00
- Stake acquired by share swap: 7,37,87,128 shares allotted 25 Feb 2025 "to acquire equity stakes in the respective target entities" — same source. Ownership: "SAIA Educational Support Services WLL Bahrain **45.00%**" (snippet via https://www.bseindia.com/tamil/xml-data/corpfiling/attachhis/ad685d46-9130-43ed-b14f-404980cc5539.pdf and https://www.bseindia.com/xml-data/corpfiling/attachhis/097f1cf2-3f40-4373-880e-0d8aa6c186ab.pdf)
- Sister Bahrain entity **Sky International Trading WLL** is a group subsidiary (70% per BSE snippet above) and "the largest contributor to the Group's performance... revenue from operations of ₹1,234.50 million" — https://www.rlpsecurities.com/Fundamental.aspx?pagename=dirrpt&reptype=DIR&companycode=14060447.00
- Related parties in the same BSE filings include **Shone Softech Limited Liability Partnership** ("Services Received") and "South Bazar Opticals" (snippets via the two bseindia.com PDFs above) — i.e. SAIA's marketing firm is paid by the same Indian group.
- Trendlyne corroborates: "SAIA Educational Support Services WLL: Associate company based in Bahrain" (snippet via https://trendlyne.com/equity/about/3655/TRIJAL/abate-as-industries-ltd)
- Shone Softech LLP profile: Kozhikode, Kerala; employee Mohammed Shibili lists "Shone Softech LLP, Dec 2015–Mar 2024, Digital Marketing Specialist" and "Shone Education Cente FZ LLC" (UAE free zone) (snippet via https://ae.linkedin.com/in/mohammed-shibili and https://rocketreach.co/mohammed-shibili-email_94587944)

## 4. Gataby venture network (Geneva)

- saiac.ch — SAIA, founded 2014, UID CHE-395.785.140 (project master notes).
- Ecole Hôtelière Helvétique — Gataby 2016, Geneva sole proprietorship: **no website domain found** (ehh.ch, ehhgeneve.ch, ehh-edu.ch, ecole-hoteliere-helvetique.ch all non-resolving; searches returned nothing).
- Lincoln School of Management — Gataby 2021, UID CHE-156.700.742: no official domain found; only social presence surfaced — LinkedIn showcase "Founded in the Alps of Geneva... help Middle Eastern professionals transform their ambitions into success" (snippet via https://www.linkedin.com/showcase/lsm-school-of-management) and Facebook page (snippet via https://www.facebook.com/p/Lincoln-School-of-Management-100070980326719). lsm.ch tested and ruled out (parking host).

## 5. Partner organizations

| Partner | Role | Source |
|---|---|---|
| Al Salama College of Optometry / Al Salama Eye Research Foundation (India) | OD training/content source: saiaedu.co interior-design page is copy-pasted Al Salama text; an optometrist lists "Doctor of Optometry (SAIA)" after BSc at Al Salama (2013-2017) | https://www.saiaedu.co/b-sc-interior-design ; https://in.linkedin.com/in/dr-abhijith-sn (snippet) |
| Arab American University (Palestine) | Posted about SAIA (earlier-project finding, not re-verified this session) | project master notes |
| Shone Global / Shone Softech LLP (Kozhikode, Kerala; Shone Education Cente FZ LLC, UAE) | Marketing collaborator — "SAIA has collaborated with Shone Global to enable the best form of marketing of the SAIA program across the global platform" | https://saiac.ch/business-collaborative-partner (snippet via search); BSE PDFs above |
| Abate AS Industries Ltd group (Coimbatore, India) | 45% owner of the Bahrain SAIA entity via Feb 2025 share swap | https://www.rlpsecurities.com/Fundamental.aspx?pagename=dirrpt&reptype=DIR&companycode=14060447.00 |
| Unnamed "approved SAIA training centres" / "training partners" | Residency/training sites for OD eligibility; recruitment channel | https://www.saiaedu.co/doctor-of-optometry ; https://www.saiaedu.co/collaborative-partner |

## 6. Open questions

1. Who holds the other **55%** of SAIA Educational Support Services WLL (CR 143046-1)? Bahrain CR lookup not completed this session; the Abate filings list percentages for stakes but not minority holders.
2. Is the Geneva proprietorship (saiac.ch, Gataby) contractually linked to the Bahrain WLL, or does the Bahrain entity simply resell SAIA "awards"? No written link found — saiaedu.co never mentions Switzerland, and saiac.ch (blocked) could not be checked for Bahrain references.
3. No website found for Shone Global / Shone Softech LLP / Ecole Hôtelière Helvétique / Lincoln School of Management — domains may not exist (social-only).
4. Whether "SAIA-approved" BSc/MSc Optometry prerequisites refer to Al Salama College of Optometry specifically (Quora claim, plus copy-paste evidence) remains to be confirmed on an official Al Salama page.
5. The OD $14,000 fee is charged by a Bahrain WLL banking with SBI OBU — worth checking who processes card payments (payment gateway not visible in static HTML).


### Zoho live-verification addendum — 19 December 2026

Probes run live from the research sandbox (curl + DNS):

- www.saiaedu.co resolves to **zhs.zohosites.com → 136.143.189.12** — the Zoho Sites hosting is re-confirmed live, straight from DNS.
- The saiaservices **DoctorofOptometry formperma form is LIVE** (HTTP 200, 261 KB): the page script declares `ZFLive.portalName = "saiaservices"` and `ZFLive.formLinkName = "DoctorofOptometry"`, and the programme dropdown offers "Doctor of Optometry" and "Integrated Doctor of Optometry". No fee amounts are printed on the form itself.
- Tested virtualoffice10636 formpermias (GetOptometryCourseDetails1, AGIApplicationForm) return **HTTP 404** — the account that carried Abate's course forms and saiac.ch's od-apply / apply-now has pulled or unpublished them since the 18 December capture; Zoho's 404 page still echoes the form names ("Get Optometry Course Details", "Online Application Forms").
- The account map above therefore stands as the last observed state: 7944 od-apply + 7604 apply-now under virtualoffice10636, 8044 project-revaluation under saiaservices, 7443 / 7831 under shoneimportexportpvtlimited. [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]]
- Full probe log: [[PDF-A-32 - 12-Verification-Ledger-Corrections-Dead-Ends]] (Zoho section).

## Connections — detective pass

- [[10 - Infrastructure and Domain Fingerprints]] — same hostname map: saiac.ch A 35.213.184.30 SiteGround; saiaedu.co AWS A records + GoDaddy NS on Zoho Sites 2.0; examresults.app NXDOMAIN.
- [[Domain Index - saiac.ch]] — live probes match: A 35.213.184.30, ns1/ns2.siteground.net, Google Workspace MX, SPF include:secureserver.net, result.saiac.ch from CT logs.
- [[01 - Same Operator - Cross-Domain Evidence]] — E4 `saiaservices` OD iframe on saiaedu.co, E6 45% associate via the 73,787,128-share swap, E16 CR 143046-1 contact block.
- [[08 - Methodology - How We Found It]] — grep + RDAP/dig method that mapped the three Zoho accounts: `virtualoffice10636`, `saiaservices`, `shoneimportexportpvtlimited`.
- [[19 - Forms Widgets and Tracker Fingerprints]] — §1 completes the Zoho map: `saiaservices` (saiaedu.co OD page + saiac.ch 8044) and `shoneimportexportpvtlimited` (saiac.ch 7443/7831, now 404).
- [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]] — page-level account map: 7443/7831 Shone form, 7944 od-apply + 7604 apply-now under `virtualoffice10636`, 8044 project-revaluation under `saiaservices`.
- [[06 - The Middlemen - Shone and Mentegoz]] — shoneglobal.com/shonesoftech.com non-resolving; `shoneimportexportpvtlimited` = Shone Import & Exports, renamed Salamath on the same CIN U51900KL2010PTC025488.
- [[18 - Registration and Legal Entities Map]] — Bahrain table (CR 143046-1, Sky International ₹1,234.50M revenue, SBI OBU) and Indian table (Abate AS CIN L65990TZ1991PLC029162, Shone Softech LLPIN AAC-0797).
- [[05 - OD Degree - Who Actually Awards It]] — same $14,000 fee collected by SAIA EDUCATIONAL SUPPORT SERVICES W.L.L into SBI OBU Bahrain acct 02701857920001, SWIFT SBINBHBMFCB.
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — the Manama front carries the identical OD/BEM copy and fees as saiac.ch.
- [[SAIA 08 - SAIA and ABATE Connection]] — same 45%/share-swap associate chain, Sky International 70% subsidiary and Feb 2025 allotment.
- [[SAIA 09 - People Directory]] — Shibili's Shone→SAIA CV; Bahrain section shows the SAIA WLL names nobody while sister Sky's staff are named.
- [[17 - People Directory (OSINT)]] — Heena Kausar Mohd Amin Rangari signs the BSE filings naming SAIA as 45% associate; SAIA-credentialed staff work across Abate.
- [[PDF-C-08 - CHAPTER-VI-FOLLOW-THE-MONEY]] — money chapter carries the same SBI OBU account/SWIFT and the 45% associate disclosure.
