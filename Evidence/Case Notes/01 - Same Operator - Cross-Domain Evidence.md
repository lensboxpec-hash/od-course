---
title: "Same Operator — Cross-Domain Evidence"
tags: [evidence, saia, abate, zoho, forms]
created: 2026-12-18
updated: 2026-12-18
---

# Evidence 01 — Same Operator: Cross-Domain Evidence

← Back to [[Evidence Master]] · Related: [[Search Info Master]] · [[Search Information/abate/19 - JavaScript Forms and Tracker Analysis|Note 19 — JS, Forms and Trackers]] · [[Search Information/saiac/SAIA 08 - SAIA and ABATE Connection|SAIA 08]]

> [!question] Question: do the Abate sites (abateinstitutions.com, abatehospital.com, abateas.com), SAIA Bahrain (saiaedu.co) and SAIA Switzerland (saiac.ch) share a common operator or business group? Strength scale: **strong** = verified in raw captured data or a primary record; **medium** = corroborated by an independent but secondary source (published claim, LinkedIn, search snippet); **weak** = single indirect signal or honest negative; **user-reported** = first-person observation by the vault owner, not yet technically verified. Every web-search result used here is snippet-only.

## Evidence table

| # | Finding | How established | Source | Strength |
|---|---|---|---|---|
| 1 | One Zoho SalesIQ tenant runs the live chat of **both** abateinstitutions.com and abatehospital.com: widgetcodes share the identical 36-char org prefix `b53d029d0c6cc8b326208ae8ec29e156`, differing only in the per-site widget suffix (`…223bf6fba88c2357891508c197805ea9` vs `…e8abf163c2ba023bde4373d2aa2c65bb`) | Grep of raw HTML `widgetcode` values; prefix comparison | `Web backup file/abateinstitutions.com/pages/16-contact.html`; `Web backup file/abatehospital.com/pages/202-about.html` | strong |
| 2 | Abate lead capture runs on **Zoho Forms, org `virtualoffice10636`**: 9 distinct forms embedded on 81 captured pages (78 abateinstitutions.com + 3 abatehospital.com; 96 embed occurrences, Python-counted 2026-12-18) | Full-URL regex `forms.zohopublic.com/virtualoffice10636/form/<Name>/formperma/<perma>` over all captured HTML | 78 files under `Web backup file/abateinstitutions.com/`; `Web backup file/abatehospital.com/pages/201-book-now.html`, `…/206-lasik.html`, `…/233-presbyond-laser-surgery-kerala.html` | strong |
| 3 | The 9 Abate forms and their formperma strings: GetOptometryCourseDetails1 `_GPXHd2Qjv-yGg1KmZZW-m9Z7MocgXan5coPUnVV0D0` (23 pages); GetInteriorDesignCourseDetailsFB `eUUmc7thc4G5DRLicRS9iXXdarIzQctLcCLCvdc-1mY` (25); GetCourseDetailsCommonFB `fU-SCN6ldfZnp1x5NVV1PL_l2-wp7ZO0ml8cbC0WGJ8` (21); GetBArchCourseDetailsFB, AGIApplicationForm, GetIntegratedOptometryCourseDetailsChennai, AlSalamaInstituteofArchitectureOnlineApplicationFo, BookAnAppointment, BookAnAppointmentInternational (full strings in Note 19 §2) | Grep-verified formperma strings, per-form page counts | Same pages as E2; inventory table in Note 19 §2 | strong |
| 4 | SAIA Bahrain's admission form is also Zoho Forms, under a **separate org `saiaservices`**: https://www.saiaedu.co/doctor-of-optometry embeds `<iframe class="zpiframe" src="https://forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dEOXb6UO6hgU">`; the org slug matches the Bahrain entity **SAIA Educational Support Services W.L.L** (CR 143046-1) | Live curl fetch 2026-12-18 (HTTP 200); iframe markup, org slug and CR number read from page source | https://www.saiaedu.co/doctor-of-optometry and /contact; [[Search Information/abate/18 - Registration and Legal Entities Map\|Note 18]] | strong |
| 5 | Both brands run the **same Zoho platform under separate tenants**: Zoho Forms (two orgs, E2 vs E4), Zoho SalesIQ chat (shared Abate account `b53d029d…` vs separate saiaedu.co account `3673a6cd0ddd…cfeb79731b60e202192c2895c9acefb61`, loader hosts `salesiq.zohopublic.com` vs `salesiq.zoho.com`), and saiaedu.co itself is built on **Zoho Sites 2.0** (`<meta name="generator" content="Zoho Sites 2.0…">`, zohocdn.com assets) | Widget/form/loader comparison across all captures + live fetch; generator meta | Note 19 §2–§4; https://www.saiaedu.co/ (/, /contact, /doctor-of-optometry) | strong for platform echo — honest wording: parallel accounts, not one shared account |
| 6 | **Corporate ownership:** SAIA Educational Support Services W.L.L (Bahrain CR 143046-1) is a 45% associate of BSE-listed Abate AS Industries Ltd, created by a non-cash swap of 73,787,128 shares (EGM 5 Feb 2025; allotment 25 Feb 2025) | Regulatory filing record established in the vault | [[Search Information/abate/18 - Registration and Legal Entities Map\|Note 18]] (BSE/EGM filings) | strong |
| 7 | **"Dr. Fauz Gataby, Director, Swiss American International Academy" keynoted the Abate Group annual convocation 2026** ("Gataby" ×3 on abateas.com) | Crawled page text | `Web backup file/abateas.com/pages/405-abate-group-of-institutions-annual-convocation-2026.html`; also `…/497-news.html`, `…/521-ashiquementegoz-in.html` | strong |
| 8 | Abate branch pages advertise certification by Gataby's academy: "Swiss American International Academy (Indian Embassy Attested -Switzerland)"; an HTML comment adds "Upon successful completion, students receive certification from the Swiss American International Academy, attested by the Indian Embassy in Switzerland" ("swiss american" ×3) | Grep of captured branch pages incl. HTML comments | `Web backup file/abateinstitutions.com/pages/11-coimbatore.html`, `…/12-chennai.html` | medium — Abate's own published claim; attestation itself unverified |
| 9 | **Shone Softech LLP** (Kozhikode/Perinthalmanna, LLPIN AAC-0797) partners = Abate founder Dr Adv. Arikuzhiyan Samsudeen + Kizhisseri Mohamed Asharaf (also Al Salama Eye Hospital director); Abate AS board pages list "Shone Softech LLP" among directorships | Registry record + captured board pages | `Web backup file/abateas.com/pages/434-dr-adv-arikuzhiyan-samsudeen.html` (also 435/436/439/442) | strong |
| 10 | Shone built/maintains **SAIA's web presence**: LinkedIn corroboration — Mohammed Shibili, IT Consultant @ SAIA 2018–2024, ex-Shone | LinkedIn profile corroboration recorded in vault | [[Search Information/saiac/SAIA 09 - People Directory\|SAIA 09]] | medium |
| 11 | Same web-vendor geography cluster: abateas.com `<meta name="author" content="ashique@mentegoz.in">` + author archive "ashique@mentegoz.in, Author at Abate AS" (Mentegoz Technologies LLP, Kozhikode); Mentegoz PDF metadata inside Abate image binaries | Meta tag, author archive page, binary string extraction | `Web backup file/abateas.com/pages/521-ashiquementegoz-in.html`; `Web backup file/abateinstitutions.com/abate-admin/uploads/news/6b1aa9a39c7bb_1796909475.webp` (`Talks By Mentegoz`); `Web backup file/abateas.com/wp-content/uploads/2026/06/indu.jpg` (`seo mentegoz`) | medium |
| 12 | Shared-authorship fingerprint in prose: the founder-bio sentence "Started Shone easymart department stores at Bahrain in 2017 and now has got 3 branches in Manama" appears **in full on both** institutions and hospital sites ("shone" ×5 on abateas.com, ×1 each on the other two) | Exact string match across sites | `Web backup file/abateinstitutions.com/pages/13-about.html` (line 421); `Web backup file/abatehospital.com/pages/202-about.html` (line 1663) | medium |
| 13 | Programme overlap in the same vertical: saiaedu.co sells Doctor of Optometry, MS/DO Ophthalmology, Bachelor of Eye Care Management (sitemap lastmod 2026-11-28) while Abate's optometry recruitment form GetOptometryCourseDetails1 runs on 23 captured pages (E3); search snippets show **saiac.ch selling the identical programme names** | Live sitemap + form inventory vs search-engine snippets | https://www.saiaedu.co/sitemap-cms.xml; https://saiac.ch/doctor-of-optometry and https://saiac.ch/bem (snippets only) | medium — saiac.ch half is snippet-only |
| 14 | **User-reported:** inspecting https://saiac.ch/doctor-of-optometry in browser devtools (2026-12-18), the vault owner saw the string **"virtual office"** in the page code and reports the Apply Now form **looks the same as Abate institutions' apply forms**. Note Abate's Zoho org slug is literally `virtualoffice10636` (E2) | First-person observation, recorded in full as such; corroboration pending — saiac.ch is CAPTCHA-gated from this sandbox and must not be fetched directly | Vault owner report, 2026-12-18 | user-reported |
| 15 | Grouped structure in the tracker layer: **separate ad accounts per Abate entity** — distinct Google Analytics (G-DSFTVWCW5B vs G-C49FMFWT28) and Facebook pixels (962220519227209 vs 1452372030429087 + 1782313885949846) per site — while the chat tenant is shared (E1): split marketing, shared infrastructure | Grep of GA measurement IDs and `fbq('init')` pixel IDs in captured HTML; occurrence counts in Note 19 §1 | Note 19 §1 and §4 of the tracker table | medium |
| 16 | saiaedu.co's own contact block publishes the same registry identity as the filings: "CR: 143046-1, Office 235, Building 479, Road 329, Block 302, Manama, Kingdom of Bahrain", info@saiaedu.co, tel:0097337733916 — pins the Zoho-Sites-built website to the entity named in E6 | Live fetch of /contact, address block extracted | https://www.saiaedu.co/contact; [[Search Information/abate/18 - Registration and Legal Entities Map\|Note 18]] | strong |
| 17 | Honest negatives: quoted formperma strings (`bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE…`, `_GPXHd2Qjv-yGg1KmZZW-m9Z7MocgX…`) and quoted org names (`"virtualoffice10636" zoho`, `"saiaservices" zoho forms.zohopublic.com`) return **zero indexed results** — neither brand's forms/orgs are indexed anywhere else, i.e. exposed only via these embeds | Web-search API 422 no-results responses, 2026-12-18 | Search log, Note 19 §7 | weak/neutral — absence from indexes neither supports nor refutes common ownership |

## Reading the evidence

- The forms layer is where a same-operator claim would be strongest, because a shared Zoho Forms org would be a single account-level fact. What is proven today is the next best thing: both brands push their admission leads through the same product (`forms.zohopublic.com` iframes) under two named orgs, one of which (`saiaservices`) self-identifies with the Bahrain associate of Abate AS (E6, E16).
- The chat layer shows the opposite pattern inside the Abate side itself: two domains, one SalesIQ tenant (E1). So within this cluster, "same org" appears where the business is one group (Abate), and "same platform, separate orgs" appears where the businesses are separate legal entities (Abate vs SAIA) — exactly what E6 predicts for a 45% associate rather than a merged operation.
- E14 is the only item claiming a *direct* technical bridge to saiac.ch, and it is user-reported until a compliant capture of the page source exists (checklist item 1). Everything else stands on captured data, filings, published pages and snippet-level corroboration.

## Web-search corroboration log (2026-12-18, snippet-only where hit)

1. `"bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE"` — 0 results (422 no-results).
2. `"_GPXHd2Qjv-yGg1KmZZW-m9Z7MocgX"` — 0 results (422).
3. `"virtualoffice10636" zoho` — 0 results (422): the org name is not indexed anywhere.
4. `"saiaservices" zoho forms.zohopublic.com` — 0 results (422).
5. `saiaedu.co "Doctor of Optometry" SAIA Bahrain admission` — hits (snippets only): saiaedu.co homepage "SAIA EDUCATION — DOCTOR OF OPTOMETRY… MS OPHTHALMOLOGY"; saiac.ch/doctor-of-optometry "Doctor of Optometry degree awarded by Swiss American International Academy (SAIA…)"; saiac.ch/bem "Bachelor in Eye Care Management (BEM)" — identical programme names on both SAIA domains (feeds E13).
6. `mentegoz abate website design Kozhikode` — 429 rate-limited, no data returned.

## Both directions

**SAIA → Abate (SAIA visible inside Abate's public footprint):**

- E7 — Gataby, director of SAIA's Swiss academy, keynoted Abate's convocation 2026.
- E8 — Abate branch pages name "Swiss American International Academy" as the certification body for its programmes.
- E13 — saiac.ch's optometry/BEM catalogue mirrors SAIA Bahrain's, overlapping Abate's core optometry recruitment funnel.

**Abate → SAIA (Abate people, capital and platform inside SAIA's footprint):**

- E6 — the ownership direction: SAIA Educational Support Services W.L.L is a 45% associate **of** Abate AS Industries Ltd via the share swap.
- E9/E10 — Abate's founder co-owns the vendor (Shone Softech LLP) that built SAIA's web presence.
- E2/E4/E5 — both brands' lead capture and chat run on Zoho under parallel org accounts, with SAIA Bahrain's whole site on Zoho Sites — the platform echo, not a shared tenant.
- E14 (user-reported) — a "virtual office" string inside saiac.ch source would put Abate's exact forms-org fingerprint (`virtualoffice10636`) on SAIA Switzerland's site; unverified.

## What would prove it conclusively

1. **saiac.ch page source** (post-CAPTCHA, authorized capture) showing an embed from `forms.zohopublic.com/virtualoffice10636/…` or `…/saiaservices/…`, or a form iframe containing the literal string "virtual office" — direct corroboration of E14.
2. **Zoho org ownership records** — the account admin e-mail / display name behind `virtualoffice10636` and `saiaservices`; obtainable only Zoho-side or from a live chat/form-session handshake, never from page HTML.
3. **SalesIQ tenant identity** behind prefixes `b53d029d…` (Abate pair) and `3673a6cd…` (saiaedu.co) — a live chat session reveals the org display name.
4. **DNS/registrar overlaps** — NS, MX and SPF records (e.g. Zoho mail includes) across saiac.ch, saiaedu.co, abateinstitutions.com, abatehospital.com, abateas.com; shared hosting IP or certificate SAN clustering.
5. **BSE/EGM filing annexures** naming SAIA Educational Support Services W.L.L's officers, cross-checked against Al Salama / Abate people — ties E6 to E9 by name.
6. **Indian Embassy attestation record** for "Swiss American International Academy" certificates, incl. the Geneva UID CHE-395.785.140 recorded in [[Search Information/abate/18 - Registration and Legal Entities Map\|Note 18]] — tests E8's claim.
7. **Shone–SAIA engagement record** (contract, invoice, site credit) naming SAIA as Shone Softech LLP's client — upgrades E10 from LinkedIn corroboration to document proof.

## Capture constraints behind this file

- saiac.ch: zero retrievable HTML by project rule (CAPTCHA + `x-robots-tag` noindex; evidence note `Web backup file/saiac.ch/saiac.ch-captcha-evidence.txt`) — all saiac.ch facts here are snippets or the user report.
- saiaedu.co: fetched live 2026-12-18 (HTTP 200 on /, /contact, /doctor-of-optometry); raw HTML kept in the project's work data for re-grep.
- abateinstitutions.com / abatehospital.com / abateas.com: static backups only this session — exact frozen JS versions are a strength of static capture (Note 19 §5).
- archive.org unreachable from this sandbox during capture windows; search-API results snippet-only; Mentegoz query rate-limited (429) and not retried beyond the 6-query cap.

## Cross-links to the in full PDF chunks

- E2/E3 (Abate's nine Zoho Forms under org `virtualoffice10636`) ↔ [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]] §5.1–5.2, which names the same account for AGIApplicationForm, GetOptometryCourseDetails1, GetCourseDetailsCommonFB, GetBArchCourseDetailsFB and GetInteriorDesignCourseDetailsFB; [[PDF-A-15 - 4-Why-does-one-Zoho-Forms-account-virtualoff]] carries the corresponding open question ("who registered the account" remains Zoho-side).
- E4/E16 (Bahrain OD form under `saiaservices`) ↔ [[PDF-A-15 - 4-Why-does-one-Zoho-Forms-account-virtualoff]] cross-check table: our live fetch found saiaedu.co running its own `saiaservices` account for the OD page, while the uploaded report's account map separately places `saiaservices`/ProjectResubmission on saiac.ch page 8044.
- E14 (user-reported "virtual office" in saiac.ch source) ↔ [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]] §5.1, where the uploaded report lists saiac.ch `/od-apply` (OnlineApplicationFormOD) and `/apply-now` (SAIAApplicationForm) under `virtualoffice10636`. This is the researcher's own report, not an independent capture from this sandbox — E14 keeps its user-reported strength until a compliant capture exists.
- E1/E15 (shared Abate SalesIQ tenant, separate ad accounts) ↔ [[PDF-A-15 - 4-Why-does-one-Zoho-Forms-account-virtualoff]] cross-check table (SalesIQ widgetcode prefixes per site); [[PDF-A-07 - 6-Domain-Infrastructure-Familiarity]] §6.1/§6.3 adds the honest negative that saiac.ch (SiteGround) and abateinstitutions.com (Hostinger) share no hosting, IP, analytics or nameservers — the platform echo is not a shared server.
- E6/E16 (SAIA Educational Support Services W.L.L, CR 143046-1) ↔ [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] §3.1/§3.4 (entity map: Bahrain WLL, "Second SAIA front (saiaedu.co), same OD/BEM copy & fees").
- E13 (programme overlap in the same vertical) ↔ [[PDF-A-03 - 2-The-Product-What-OD-Is-in-This-Complex]] §2.1–2.3 (OD/BEM product copy and fees from saiac.ch page 7443) and [[PDF-A-16 - 5-Why-does-SAIA-s-OD-application-offer-Abate]] (SAIA's own OD application offering Abate's campuses and non-optometry courses — the cross-wiring E13 describes at snippet level).
- E7/E9/E10 (people layer: Gataby keynote, Shone Softech partners) ↔ [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] §3.6–3.7 (Shone Import & Exports Pvt Ltd MCA record with Abate's chairman/co-chairman as directors; 2026 convocation officers naming Fauz Gataby).

## Connections — detective pass

- [[00 - START HERE - The Case in Ten Points]] — point 6 flags virtualoffice10636 as "the single strongest technical fingerprint in this vault".
- [[07 - Cross Mentions and Public Endorsements]] — 96 virtualoffice10636 embeds across 81 captured pages, plus the Gataby keynote (E7) and the 45% associate filing (E6).
- [[10 - Infrastructure and Domain Fingerprints]] — saiaedu.co built on Zoho Sites 2.0 and the saiaservices DoctorofOptometry formperma bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE row.
- [[11 - Riseable Questions - Connected Dots]] — riseable question 4: why ONE Zoho Forms account (virtualoffice10636) serves both SAIA and Abate intakes.
- [[08 - Methodology - How We Found It]] — methodology note maps the three intake accounts virtualoffice10636, saiaservices and shoneimportexportpvtlimited.
- [[Search Information/abate/19 - Forms Widgets and Tracker Fingerprints]] — widgetcode row siqb53d029d0c6cc8b326208ae8ec29e156… marked "shared" between abateinstitutions.com and abatehospital.com.
- [[PDF-A-09 - 8-Technical-Fingerprint-abateinstitutions-co]] — Hostinger NS/147.93.99.216, GA4 G-DSFTVWCW5B, GTM TSZKLC92 and Zoho SalesIQ widget fingerprints of abateinstitutions.com (Perinthalmanna 679322).
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — Manama CR 143046-1 front with identical OD/BEM copy and fees is the E6 Bahrain entity.
- [[PDF-A-31 - 11-Claim-vs-Record-Matrix]] — matrix rows: Abate form offers on the same virtualoffice10636 account, 2026 convocation "Dr. Fauz Gataby", saiaedu.co OD $14,000 under Bahrain WLL CR 143046-1.
- [[PDF-C-07 - CHAPTER-V-SHARED-PLUMBING]] — "the literal architecture of virtualoffice10636" chapter, also carrying SalesIQ b53d029d and SBI OBU 02701857920001.
- [[05 - OD Degree - Who Actually Awards It]] — live saiaedu.co OD page embeds forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEw… (the E4 URL).
