---
title: Cross Mentions and Public Endorsements
aliases:
  - Evidence 07
  - Abate SAIA cross mentions
tags:
  - evidence
  - saia
  - abate
  - cross-mentions
created: 2026-12-18
updated: 2026-12-18
type: evidence
---
# Evidence 07 — Cross Mentions and Public Endorsements

← Back to [[Evidence Master]] · Method: local `grep -ril` sweep over `Web backup file/` (sentence contexts extracted with python; script: `/home/z/my-project/scripts/cross_mentions_extract.py`) + web verification 2026-12-18 (5 successful searches; a 6th was rate-limited 429 twice — reported in §4). saiac.ch never fetched directly — CAPTCHA-blocked per [[SAIA Search Info Master]].

## 1. What the sweep found (local, Abate's own words — strongest evidence)

Sweep terms: `gataby`, `swiss american`, `saiac`, `saiaservices`, `virtualoffice10636` (plus `shone` for the partner cluster). `saiaservices`: **0 hits anywhere** (the Bahrain entity is always written "SAIA Educational Support Services", never "saiaservices"). `saiac`: **92 hits, all inside `Web backup file/saiac.ch/`** (the vault's own reports/access evidence) — zero on any Abate page. `gataby`: 5 hits in 4 files; `swiss american`: 10 hits in 7 files (3 of them our own saiac.ch vault notes). The Abate-side clusters:

**(a) abateas.com — the Gataby keynote sentence, in full identical on three pages:**

> `Web backup file/abateas.com/pages/405-abate-group-of-institutions-annual-convocation-2026.html:784` (same text at `497-news.html:972` and `521-ashiquementegoz-in.html:973`):
> "Dr. Fauz Gataby, Director of the Swiss American International Academy, delivered the keynote address, sharing perspectives on the evolving global landscape for healthcare and design professionals."

"saiac" as an acronym: **0 hits anywhere on abateas.com** — the connection is always via the full brand name "Swiss American International Academy", never "SAIA".

**(b) abateinstitutions.com — SAIA named as the certificate issuer on course pages:**

> `Web backup file/abateinstitutions.com/pages/12-chennai.html:1164` and `pages/11-coimbatore.html:1015` (identical):
> "Certificate: Swiss American International Academy (Indian Embassy Attested -Switzerland)"
> `pages/11-coimbatore.html:2291` (inside a commented-out FAQ block):
> "Upon successful completion, students receive certification from the Swiss American International Academy, attested by the Indian Embassy in Switzerland."

**(c) The "Shone" cluster — Abate directors partner in Shone-named firms:**

> `abateas.com/pages/434-dr-adv-arikuzhiyan-samsudeen.html:775` (the founder/chairman's own bio):
> "Also, he is a partner in Malappuram Opticals and Vision Centre LLP, Nilambur Opticals and and Vision Centre LLP, Shone Softech LLP, Nass Infrastructure and Development LLP, Calicut Laser Center LLP, Manjeri Opticals and Vision Centre LLP, and South Bazar Opticals and Vision Centre Kannur LLP."

"Shone Softech LLP" also appears in director bios `435-dr-muhemmed-swadique.html:774`, `436-dr-m-a-safarulla.html:775`, `439-mr-ali-thonikkadavath.html:774`, `442-mr-pattassery-alavi-haji.html:774` (all "he is a partner in … Shone Softech LLP …"). The Bahrain side: `abateinstitutions.com/pages/13-about.html:421` and `abatehospital.com/pages/202-about.html:1663` (identical): "Started Shone easymart department stores at Bahrain in 2017 and now has got 3 branches in Manama."

**(d) `virtualoffice10636` — one shared Zoho Forms back-office for both Abate websites:**

96 hits in 81 files, all of them Zoho Forms embeds/links: `https://forms.zohopublic.com/virtualoffice10636/form/<FormName>/formperma/…`. Inventory by form (grep -ohE, deduped): `GetInteriorDesignCourseDetailsFB` ×28, `GetOptometryCourseDetails1` ×24, `GetCourseDetailsCommonFB` ×21, `GetBArchCourseDetailsFB` ×8, `AGIApplicationForm` ×7, `BookAnAppointmentInternational` ×4, `GetIntegratedOptometryCourseDetailsChennai` ×2, `BookAnAppointment` ×1, `AlSalamaInstituteofArchitectureOnlineApplicationFo` ×1. Domains: `abateinstitutions.com` (admission/lead forms, e.g. `pages/01-home.html`, `pages/02-optometry.html`) and `abatehospital.com` (booking forms, e.g. `pages/201-book-now.html`, `pages/206-lasik.html`). **`abateas.com` uses none** (0 `zohopublic` hits). Two ties follow: (i) Abate's colleges and hospital share one Zoho account — one lead-capture back-office; (ii) the same account hosts the application forms of **Al Salama Institute of Architecture** and an "AGI" form, putting the Al Salama-branded architecture school inside Abate's own form infrastructure. Caveat: this is an Abate-internal tie; there is no way to test whether SAIA shares the account (saiac.ch backup has 0 hits and the live site is unfetchable), so it supports common control of Abate's sites, not the SAIA link. Also a site bug: nav links like `pages/01-home.html` point to `https://abateinstitutions.com/https://forms.zohopublic.com/…` (relative-URL error).

## 2. saiac.ch side — no mentions found

`grep -rin "abate|shone|kerala|calicut|perinthalmanna"` over `Web backup file/saiac.ch/` (3 MD reports + captcha/access evidence, 14 files): **zero mentions of Abate, Shone, Kerala, Calicut or Perinthalmanna in any saiac.ch-derived content.** The only 3 hits are in the vault's own `Asset Report - saiac.ch.md:53-57`, which merely lists abateas.com/abateinstitutions.com as sibling domains in the backup tree — vault metadata, not SAIA's words. The traffic is one-directional at text level: Abate names SAIA; saiac.ch never (publicly) names Abate.

## 3. Page notes (read in full)

- **405 — convocation article** (`https://abateas.com/abate-group-of-institutions-annual-convocation-2026/`, published 2026-05-12): "Perinthalmanna, May 9, 2026 – More than 200 graduating students from the Abate Group of Institutions were conferred their degrees at the institution's Annual Convocation Ceremony 2026, held at Khayaal Palace, Mankada." Graduating streams: "Optometry, Doctor of Optometry (OD), Interior Design, and Eye Care Management". Presided by "Dr. Adv. Samsudheen, Chairman and Managing Director of the Abate Group of Companies". Footer: "The institutions are part of Abate AS, a BSE-listed conglomerate headquartered in Perinthalmanna, Kerala" — i.e. the SAIA director keynoted a degree ceremony of a BSE-listed group's institutions, in Kerala, with Abate leadership on stage. Author (Yoast schema on 405/497/521): "ashique@mentegoz.in".
- **407 — Mid-Day feature** (`https://abateas.com/abate-as-industries-featured-in-mid-day-a-recognition-of-vis.html`, 2026-04-22): Abate's own announcement of a Mid-Day "buzz" placement: "Read the full article "Founders and entrepreneurs with a vision to transform the Indian economy" featured in mid-day.com." → URL `https://www.mid-day.com/buzz/article/founders-and-entrepreneurs-with-a-vision-to-transform-the-indian-economy-9425`. **Web check:** the live Mid-Day page (fetched 2026-12-18) shows "Updated On: 16 April, 2026 … Mumbai" and names only "Dr. Kshitij Mody" in the visible text; **no Abate/Samsudeen mention visible** (body truncated behind "Read More"; a "buzz"-section advertorial, not editorial coverage). No SAIA link in it either way.
- **416 — news-updates** (`abateas.com/pages/416-news-updates.html`): no Gataby/SAIA text in the file; it carries the convocation news card linking to the 405 article (`:861-873`: "Over 200 Graduates Receive Degrees at Abate Group of Institutions Annual Convocation 2026", convocation photo `abate-convocation-2026-for-abateas.jpg`).
- **521 — Mentegoz author archive** (`abateas.com/pages/521-ashiquementegoz-in.html`, canonical `https://abateas.com/author/ashiquementegoz-in/`): "All posts by : [email protected]" — the Abate webmaster account (Mentegoz, a Kerala web agency). The Gataby sentence at `:973` is the 405 post's excerpt in this archive. All Abate news content, including the SAIA endorsements, is published through this single agency author.

## 4. Web verification (snippets unless noted; checked 2026-12-18)

- **SAIA stake % upgraded from SAIA 08's "snippet-only":** BSE filing PDF (Apr 1, 2024) snippet: "SAIA Educational Support Services WLL Bahrain. 45% c. Sky International Trading WLL Bahrain. 70% d. Prudential Management Services…" (`https://www.bseindia.com/xml-data/corpfiling/attachhis/097f1cf2-3f40-4373-880e-0d8aa6c186ab.pdf`); repeated "SAIA … 45.00% … Sky … 70.00%" in the Mar 31, 2026 filing (`https://www.bseindia.com/tamil/xml-data/corpfiling/attachhis/ad685d46-9130-43ed-b14f-404980cc5539.pdf`) and "The Company also has one associate company: … M/s. SAIA Educational Support Services WLL, incorporated in Bahrain." (Feb 12, 2026, `https://www.bseindia.com/xml-data/corpfiling/AttachHis/099fbc9c-c86b-41bf-a1fd-68a843fd83e6.pdf`).
- **Shone Global on saiac.ch (snippet-only; site CAPTCHA-blocked, Wayback unreachable):** search snippet of `https://saiac.ch/business-collaborative-partner`: "Shone Global is a prestigious group of entrepreneurs who works around the …" — full wording per [[SAIA 04 - Activity Channels and Social Media]]: SAIA "collaborated with Shone Global to enable the best form of marketing of the SAIA program across the global platform". This is SAIA's own page naming the same "Shone" brand Abate directors partner in.
- **People overlap (LinkedIn snippets):** Mohammed Shibili — "Swiss American International Academy. فبراير ٢٠١٨ - مارس ٢٠٢٤. سويسرا. Full Stack Developer. Shone Softech LLP. ديسمبر ٢٠١٥ - مارس …" (`https://ae.linkedin.com/in/mohammed-shibili`; corroborated `https://rocketreach.co/mohammed-shibili-email_94587944`: "Swiss American International Academy; 2015-2024 Full Stack Developer @ Shone Softech LLP; 2017-2020 Digital Marketing Specialist @ Shone Education Cente FZ…"). Shahid Nihal — "Marketing & Growth Strategist | Business Head, Sky International … Swiss American International Academy. Bachelor in Eye Care Management" (`https://bh.linkedin.com/in/shahidnihal`; per [[SAIA 04 - Activity Channels and Social Media]] and [[Search Information/abate/17 - People Directory (OSINT)]]) — a SAIA alumnus heading Abate's Bahrain subsidiary Sky International Trading WLL while marketing both Abate websites.
- **Shone Softech's registered base (snippet):** TRAI DLT Registered Principal Entities List (Scribd copy, 02 Oct 2021): "SHONE SOFTECH LIMITED LIABILITY 3428 PALAKKAD ROAD, PERINTH…" (`https://www.scribd.com/document/545888053/Trai-Entity-Report-02-Oct-2021`) — Shone Softech registered on Palakkad Road, Perinthalmanna, Abate's home town.
- **Weak/indirect:** Quora: "Al Salama College of Optometry in the only institution to offer OD in India in partnership with Swiss American International Academy" (`https://www.quora.com/What-is-the-accreditation-of-a-BSc-optometry-course-in-foreign-countries-conducted-by-Alagappa-University`, snippet per [[SAIA 06 - Recognition and Credibility]]) — third-party, Al Salama not Abate. A Facebook video on Abate Opticals' page reportedly carrying a "Swiss American International Academy — Kolej & Universiti" page tag (`https://www.facebook.com/abateopticals/videos/589353298780842/`) is recorded in an earlier draft of this note only — **unverified**: no vault note and none of this session's searches reproduced it; treat as unconfirmed until re-found.
- **Not found / not run (stated explicitly):** no independent public posts (news, LinkedIn, Facebook) about the May 2026 convocation mention Gataby — searches for `"Fauz Gataby" "Swiss American International Academy"` and for the convocation return only abateas.com pages (405 article, `abateas.com/category/news`, `abateas.com/author/ashiquementegoz-in`) plus Swiss registry/directory listings of the Geneva firm (Kompass, Moneyhouse, aili.ch, graph.swiss); no Mid-Day text naming Abate; no saiac.ch mention of Abate; no fetchable copy of the saiac.ch partner page. A planned 6th query (`"Swiss American International Academy" "Al Salama"` minus Abate domains) failed twice with upstream 429 rate-limit — **unknown, not a zero**; Al Salama-side snippets already captured in [[SAIA 06 - Recognition and Credibility]].

## 5. Evidence table

| # | Claim | Quote (abridged) | Source | Strength |
| --- | --- | --- | --- | --- |
| 1 | SAIA's director keynoted Abate's 2026 convocation | "Dr. Fauz Gataby, Director of the Swiss American International Academy, delivered the keynote address…" | `abateas.com/pages/405…convocation-2026.html:784` (+497:972, 521:973); live: abateas.com/abate-group-of-institutions-annual-convocation-2026 | **Strong** — Abate's own words |
| 2 | Abate courses issue SAIA certificates | "Certificate: Swiss American International Academy (Indian Embassy Attested -Switzerland)" | `abateinstitutions.com/pages/12-chennai.html:1164`, `11-coimbatore.html:1015` | **Strong** — Abate's own words |
| 3 | Abate chairman & directors partner in Shone Softech LLP | "he is a partner in … Shone Softech LLP …" | `abateas.com/pages/434…:775` (+435, 436, 439, 442); "Shone easymart… Bahrain" `abateinstitutions.com/pages/13-about.html:421` | **Strong** — Abate's own words |
| 4 | SAIA names Shone Global as its marketing collaborator | "Shone Global is a prestigious group of entrepreneurs…"; "collaborated with Shone Global to enable the best form of marketing" | `https://saiac.ch/business-collaborative-partner` (snippet; site blocked) + [[SAIA 04 - Activity Channels and Social Media]] | **Strong** (SAIA's own words) — retrieval snippet-only |
| 5 | SAIA Bahrain is Abate's 45% associate (regulatory filing) | "SAIA Educational Support Services WLL Bahrain. 45% … Sky International Trading WLL Bahrain. 70%" | BSE PDFs 2024-04-01 & 2026-03-31 (URLs in §4); Trendlyne/IFIN echo | **Strong** — party's statutory filing, snippet-retrieved |
| 6 | Same staff across SAIA and Shone/Abate orbit | Shibili: SAIA dev 2018–2024 + Shone Softech LLP; Shahid Nihal: "Business Head, Sky International… Swiss American International Academy" | ae.linkedin.com/in/mohammed-shibili; bh.linkedin.com/in/shahidnihal | **Medium** — third-party snippets |
| 7 | Mid-Day "endorsement" of Abate | Abate's claim: "Read the full article 'Founders and entrepreneurs…' featured in mid-day.com" | `abateas.com/pages/407…:768` → mid-day.com URL in §3; live page shows no Abate text | **Weak** — claim is Abate's own; article silent (visible part), no SAIA link |
| 8 | SAIA brand co-tagged on Abate social media | Facebook page tag "Swiss American International Academy — Kolej & Universiti" on abateopticals video | facebook.com/abateopticals/videos/589353298780842 | **Unverified** — earlier draft only; not reproduced this session |
| 9 | Third-party perception of SAIA-linked OD in India | "only institution to offer OD in India in partnership with Swiss American International Academy" | quora.com (Alagappa accreditation Q) | **Weak** — third-party, concerns Al Salama |
| 10 | One Zoho back-office (`virtualoffice10636`) behind abateinstitutions.com + abatehospital.com, incl. Al Salama Institute of Architecture application form | `https://forms.zohopublic.com/virtualoffice10636/form/…` (96 embeds/links, 9 form names) | 81 pages under `abateinstitutions.com/pages/…`, `abatehospital.com/pages/…` (§1d) | **Medium** — common infrastructure, Abate-internal only |
| 11 | Shone Softech LLP registered in Perinthalmanna | "SHONE SOFTECH LIMITED LIABILITY 3428 PALAKKAD ROAD, PERINTH…" | scribd.com DLT entity list, 2021-10-02 (§4) | **Medium** — third-party registry copy, snippet |

## 6. Bottom line

Two independent parties each name the other's brand in their own published words: Abate's sites name "Swiss American International Academy" (certificate issuer + keynote speaker) and the "Shone" firms; SAIA's site names "Shone Global"; and Abate's BSE filings name "SAIA Educational Support Services WLL" as a 45% Bahrain associate alongside its 70% Sky International Trading WLL subsidiary. Locally, Abate's college and hospital sites run their admission and booking forms through one Zoho account (`virtualoffice10636`) that also hosts the Al Salama Institute of Architecture application form — one lead-capture back-office behind the Abate/Al Salama web. The public-endorsement pattern itself: a Geneva-on-paper "academy" (sole proprietorship "SAIA, F. Gataby", UID CHE-395.785.140, c/o Cofidest SA, rue de l'Athénée 24; zero Wayback history, CAPTCHA-gated site) supplies the "Director" who keynotes the convocation of a BSE-listed Kerala group and is named as the certificate-issuer on its course pages — each side borrows the other's prestige (Swiss for Abate, an Indian institution base for SAIA), and neither endorsement is picked up by any third party. What it supports: a real, mutually advertised Abate–SAIA relationship (keynote, certificates, Bahrain associate, shared Shone branding, shared staff). What it does not: the missing link stays the same as in [[SAIA 08 - SAIA and ABATE Connection]] — no fetched document ties SAIA Geneva (saiac.ch) to SAIA Bahrain; the legal identity behind the "Swiss" endorsement is unverified, saiac.ch never publicly mentions Abate, and the Mid-Day "recognition" is, on inspection, an advertorial that does not name Abate in its visible text.

## Cross-links to the in full PDF chunks

- §1a / §5 row 1 (Gataby keynote) ↔ [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] §3.5/§3.7 — the report's convocation record (9 May 2026, 200+ graduates, "Dr. Fauz Gataby keynote") and its officers list naming "Fauz Gataby ('Director of the Swiss American International Academy')" match the vault's page-405 capture line for line.
- §1d (`virtualoffice10636` back-office) ↔ [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]] §5.1–5.2 — the same five Abate form names under that account; the report's account map additionally places saiac.ch `/od-apply` and `/apply-now` under the same account (researcher-reported, not independently captured here), so §1d's caveat that SAIA's side is untestable from local data stands.
- §1c/§4 (Shone cluster) ↔ [[PDF-A-18 - 7-Why-was-SAIA-s-named-collaborator-Shone-Gl]] and [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] §3.6 — MCA/registry record for Shone Import & Exports Pvt Ltd (now Salamath), Palakkad Road, Perinthalmanna, directors Samsudeen Arikuzhiyan and Mohammed Kutty Arikuzhiyil (Abate's chairman/co-chairman namesakes).
- §4 (Shibili overlap) ↔ [[PDF-A-21 - 10-Why-is-SAIA-s-sole-WP-author-mohammed-shi]] — WP user 14 `mohammed shibili` authored all 25 saiac.ch pages; the report flags the name match with the Bahrain WLL's Account Relationship Manager (2021–2024) as [C], the same snippet-level strength §4 records.
- §1b/§5 row 2 ("Indian Embassy Attested" certificate line) ↔ [[PDF-A-23 - 12-What-does-Indian-Embassy-Attested-Certifi]] — the same brochure line carried as an open attestation question ("settled by: inspecting the attestation itself; no Swiss registry record mentions it").
- §3 (convocation article) ↔ [[PDF-A-29 - 18-Why-are-2026-OD-BEM-degrees-conferred-at]] — OD/BEM degrees conferred at Abate's convocation with SAIA's "Director" present, yet no SAIA-side mention or graduate list; and [[PDF-B-04 - Chapter-3-Following-the-Trail-to-Kerala-Tami]], the story-edition chapter on the Kerala/Tamil Nadu trail and the "Shone Global" bridge.
- §4 (45% associate BSE filings) ↔ [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] §3.1 — the report's entity map lists the Bahrain WLL as the "Second SAIA front (saiaedu.co)" with "same OD/BEM copy & fees", consistent with the associate disclosures §4 quotes.

## Connections — detective pass

- [[00 - START HERE - The Case in Ten Points]] — point 10 "Everything operational anchors back to Kerala" cites this note for the convocation stage.
- [[01 - Same Operator - Cross-Domain Evidence]] — E7/E8 mirror the keynote and certificate-issuer findings; E2's 96-embed virtualoffice10636 count matches §1d.
- [[06 - The Middlemen - Shone and Mentegoz]] — the Shone entity table (LLPIN AAC-0797, CIN U51900KL2010PTC025488, Shone easymart Bahrain 2017) behind §1c.
- [[10 - Infrastructure and Domain Fingerprints]] — inventories the same virtualoffice10636, saiaservices and shoneimportexportpvtlimited Zoho account map.
- [[11 - Riseable Questions - Connected Dots]] — question 12: what does "Indian Embassy Attested Certificate" actually attest.
- [[Search Information/abate/18 - Registration and Legal Entities Map]] — SAIA Educational Support Services W.L.L, CR 143046-1, listed as Abate AS associate in the FY26 report.
- [[Search Information/saiac/SAIA 09 - People Directory]] — Shahid Nihal row: BEM holder and Business Head, Sky International Trading W.L.L (Bahrain).
- [[Search Information/abate/11 - Affiliation and Certification]] — "Certificate claimed: Swiss American International Academy (Indian Embassy attested – Switzerland)".
- [[Search Information/saiac/SAIA 02 - Optometry and Eye Care Programs]] — same Abate line "Duration: 4 Years B.Sc + 1 Year Doctor of Optometry. Certificate: Swiss American International Academy (Indian Embassy Attested -Switzerland)".
- [[PDF-A-16 - 5-Why-does-SAIA-s-OD-application-offer-Abate]] — SAIA's own OD application offering Abate's campuses and non-optometry courses (Interior Design, B.Arch).
- [[PDF-A-19 - 8-Why-did-the-2018-OD-pages-name-Al-Salama-a]] — 2018 OD pages named Al Salama at $9,000 before the 2020 rewrite dropped the name and raised the fee.
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — Manama CR 143046-1 second front is the saiaedu.co operator named in §4's filings.
- [[PDF-C-08 - CHAPTER-VI-FOLLOW-THE-MONEY]] — money chapter lists Sky International Trading WLL (₹1,234.50M revenue) among subsidiaries alongside the 45% associate.
- [[PDF-C-06 - CHAPTER-IV-THE-HUMAN-NETWORK]] — Shahid Nihal (BEM) Business Head at Sky International crossover in the human-network chapter.
- [[PDF-A-31 - 11-Claim-vs-Record-Matrix]] — matrix rows for the 2026 convocation "Dr. Fauz Gataby" and the shared virtualoffice10636 account.
