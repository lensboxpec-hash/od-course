---
title: "Infrastructure and Domain Fingerprints"
tags: [evidence, infrastructure, dns, tls, wordpress, zoho]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]] · Related: [[Evidence/01 - Same Operator - Cross-Domain Evidence|Evidence 01]] · [[Evidence/PDF-A-07 - 6-Domain-Infrastructure-Familiarity|PDF-A-07]] · [[Search Information/abate/19 - JavaScript Forms and Tracker Analysis|Note 19]]

# 10 — Infrastructure and Domain Fingerprints

> [!info] Scope and source markers. This note merges the researcher's technical dossier (PDF-A-07/08/09, in full chunks in this vault) with this project's independent probes and captures (RDAP/DNS live 2026-12-18; JS/HTML extraction `work/js_analysis.json`, analysed in [[Search Information/abate/19 - JavaScript Forms and Tracker Analysis|Note 19]]). Markers: **[PDF]** = dossier claim; **[live 2026-12-18]** = independently verified by this project; **[D]** = first-pass, not re-verified (dossier's own grading). archive.org is unreachable from this sandbox (verified 2026-12-18), so the Wayback status of every URL below is unknown unless the PDF itself reports a capture.

## 1. Hostname map (merged: dossier + live probes)

| Hostname | Role | Registered | DNS / hosting | Notes | Source |
|---|---|---|---|---|---|
| saiac.ch | Main "SAIA" site (WordPress) | 2018-04-30 (.ch RDAP) | A 35.213.184.30 (SiteGround edge on Google Cloud, nginx); NS ns1/ns2.siteground.net; GoDaddy registrar; no AAAA | Host-header bucket `8441280b…`; MX Google Workspace; SPF include:secureserver.net | [PDF] + [live 2026-12-18] |
| www.saiac.ch | Alias | — | 301 → apex | bucket `6b7412fb…` | [PDF] |
| result.saiac.ch | "Results" host | subdomain | A 35.213.184.30; Let's Encrypt cert issued 2026-12-02 | has served a 4-byte `TEST` file since ≥ 2024-08-15 | [PDF] |
| mail/webmail/ftp/ssh.saiac.ch | Service aliases | — | A 35.213.184.30 | SiteGround edge | [PDF] |
| host.saiac.ch | Email host | — | CNAME email.secureserver.net → 15.197.155.180 | leftover GoDaddy mail config | [PDF] |
| saiaedu.co | Bahrain SAIA front | — | A 3.33.251.168 / 15.197.225.128 (AWS); NS domaincontrol.com (GoDaddy) | built on Zoho Sites 2.0; same copy/fees as saiac.ch | [PDF] + [live 2026-12-18] |
| abateinstitutions.com | Abate group site | 2023-05-26 (exp. 2027-05-26) | NS NS1/NS2.DNS-PARKING.COM (Hostinger); client delete/renew/transfer/update prohibited | GA4 `G-DSFTVWCW5B`, GTM `TSZKLC92` | [PDF] + [live 2026-12-18] |
| abateas.com | Abate WordPress site | 2021-06-25 | GoDaddy registrar + Cloudflare NS | shares Hostinger box per first-pass [D]; REST post 4074 readable | [PDF] + [live 2026-12-18] |
| abatehospital.com | Abate hospital vhost | 2023-05-26 | NS DNS-PARKING.COM (Hostinger) | same IP per first-pass [D], not re-verified | [PDF] + [live 2026-12-18] |
| examresults.app | Old results host | — | NXDOMAIN (DoH Status 3); 0 CT entries | linked from saiac.ch `/results` | [PDF] |
| forms.zohopublic.com | Third-party forms host | — | Zoho SaaS | 3 accounts mapped (§3) | [PDF] + [live 2026-12-18] |

## 2. Hosting split — and the honest negative

| Platform | Runs | Evidence |
|---|---|---|
| SiteGround (Google Cloud IP 35.213.184.30) | saiac.ch only | nginx edge, `x-cache-enabled: True`, SiteGround WAF + sg-captcha PoW — [PDF-A-07 §6.3, PDF-A-08 §7.1] |
| Hostinger | abateinstitutions.com + abatehospital.com (both 2023-05-26); abateas.com shares the box per first-pass [D] | DNS-PARKING NS on both 2023 registrations; origin 147.93.99.216 (Hostinger hcdn), PHP 8.2.36 / LiteSpeed — [PDF-A-09, D] + [live 2026-12-18] |
| Zoho Sites 2.0 (AWS A records in front) | saiaedu.co only | generator meta "Zoho Sites 2.0", zohocdn.com assets — [live 2026-12-18, Note 19 §4; AWS A records PDF] |
| none (dead) | examresults.app | NXDOMAIN — [PDF] |

> "No shared hosting, IP, analytics, or nameservers between saiac.ch (SiteGround) and abateinstitutions.com (Hostinger). No cross-links in page bodies. The 'familiarity' is in names, forms, directors, and people — not in a shared server." — [[Evidence/PDF-A-07 - 6-Domain-Infrastructure-Familiarity|PDF-A-07 §6.3]]

## 3. Zoho surface — three Forms accounts, two SalesIQ orgs

Zoho Forms URLs have the shape `forms.zohopublic.com/<account>/form/<FormName>/formperma/<token>`; the `<account>` segment identifies the owning tenant — two sites embedding the same account means one owner is collecting both intakes [PDF-A-06 §5].

| Forms account | Where it appears | Forms observed | Source |
|---|---|---|---|
| `virtualoffice10636` | saiac.ch pages 7944 `od-apply` (OnlineApplicationFormOD) and 7604 `apply-now` (SAIAApplicationForm); abateinstitutions.com 78 pages + abatehospital.com 3 pages (96 embed occurrences, 9 distinct form URLs incl. AGIApplicationForm, GetOptometryCourseDetails1, GetCourseDetailsCommonFB, GetBArchCourseDetailsFB, GetInteriorDesignCourseDetailsFB, AlSalamaInstituteofArchitectureOnlineApplicationFo) | one account collects **both** SAIA-OD and Abate admission intakes | [PDF-A-06] + [backup capture, Note 19 §2] |
| `saiaservices` | saiac.ch page 8044 `project-revaluation` (ProjectResubmission); saiaedu.co/doctor-of-optometry embeds `forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE…` | slug matches Bahrain entity **SAIA Educational Support Services W.L.L** (CR 143046-1) | [PDF-A-06] + [live 2026-12-18] |
| `shoneimportexportpvtlimited` | saiac.ch pages 7443 + 7831 (`doctor-of-optometry`, `-copy`) → CourseApplicationForm, now 404 while SAIA's "collaborated with Shone Global" page 7753 stays live | name consistent with **Shone Softech LLP** (LLPIN AAC-0797; partners Samsudeen + Asharaf) | [PDF-A-06, PDF-A-04] |

Caveat: Zoho publishes no account ownership; account-level metadata (owner e-mail, region) never appears in HTML — only Zoho-side records could name the registrant [PDF-A-06 §5.2, Note 19 §8].

**SalesIQ chat orgs.** abateinstitutions.com widgetcode `siq`+`b53d029d0c6cc8b326208ae8ec29e156`+`223bf6fba88c2357891508c197805ea9`; abatehospital.com `siq`+**same 36-char org prefix**+`e8abf163c2ba023bde4373d2aa2c65bb` — one SalesIQ tenant runs the live chat of both Abate sites [js_analysis.json, Note 19 §3]. saiaedu.co uses a different widgetcode (`3673a6cd0ddd…cfeb79731b60e202192c2895c9acefb61`) and the other loader host (`salesiq.zoho.com` vs `salesiq.zohopublic.com`) — same platform, separate account [Note 19 §3–4]. saiac.ch: no SalesIQ observed (zero retrievable HTML in this vault — CAPTCHA-gated).

## 4. Tracker inventory (captured JS/HTML)

| Site | Pages captured | GA4 | FB pixels | SalesIQ widgetcode | Other captured markers |
|---|---|---|---|---|---|
| abateinstitutions.com | 180 | `G-DSFTVWCW5B` | `962220519227209` | `siqb53d029d…223bf6fba88c2357891508c197805ea9` | GTM `TSZKLC92` [PDF-A-09]; legacy form action `contact-form-submit.php`; own admin at `/abate-admin/` |
| abatehospital.com | 146 | `G-C49FMFWT28` | `1452372030429087`, `1782313885949846` | `siqb53d029d…e8abf163c2ba023bde4373d2aa2c65bb` | same template family; jQuery 3.7.1 vs institutions' 3.6.1 — separate builds of one template |
| abateas.com | 122 | none in static HTML (Site Kit 1.190.0 installed, injects live) | none in static HTML | none | Forminator via `admin-ajax.php` + `wp-comments-post.php`; generator meta `WordPress 7.1.5` + Elementor 4.4.1 (recorded as captured — string not corroborated against known WP releases); meta author `ashique@mentegoz.in` (Mentegoz, Kozhikode) |
| saiaedu.co (live fetch) | 3 | none seen | none seen | `3673a6cd0ddd…cfeb79731b60e202192c2895c9acefb61` | Zoho Sites 2.0 generator; Zoho Forms iframe (§3) |
| saiac.ch | 0 retrievable | unknown | unknown | unknown | CAPTCHA-gated; the dossier reports DNS/TLS/WAF only, no tracker IDs |

Reading: distinct GA + pixel IDs per Abate entity = separate ad accounts per entity, while the chat tenant is shared — split marketing, shared chat infrastructure. Cross-mention counts (js_analysis.json): "abate" ×16,433 / ×21,316 / ×27,419 across the three Abate sites; "shone" ×1 / ×1 / ×5; "swiss american" ×3 / ×3; "gataby" ×3 (abateas.com). No tracker ID is shared between any SAIA-side and Abate-side property — consistent with the dossier's "no shared analytics" negative.

## 5. Stack freeze & CVE exposure (PDF-sourced — passive advisory map, no active testing)

saiac.ch, all from [[Evidence/PDF-A-08 - 7-Technical-Fingerprint-saiac-ch|PDF-A-08]]: WordPress core **5.6** (Dec 2020; generator meta, readme.html 200), Eduma 3.5.2 + eduma-child, WooCommerce 4.8.0, WPBakery 5.5.4.1, Slider Revolution 5.4.8 (2018, effectively EOL), Contact Form 7 5.3.1 (form 7335), Yoast 15.4; SiteGround edge cache active; **no security headers** (no HSTS/CSP/X-Frame-Options).

| Component | Advisory (public, passive) | Reachability per PDF |
|---|---|---|
| WP 5.6 | CVE-2021-29447 (Media XXE, fixed 5.7.1); CVE-2022-21661 (SQLi, fixed 5.8.3); CVE-2021-44223 (fixed 5.8) — 4+ yrs missed patches | REST users/media open; xmlrpc.php TLS reset; wp-cron.php 200 |
| CF7 5.3.1 | CVE-2020-35489 unrestricted file upload, fixed 5.3.2 (CVSS 8.1/10.0) | form 7335 has no file-upload field |
| WPBakery 5.5.4.1 | CVE-2024-5709 Author+ LFI ≤7.7, fixed 7.8 (CVSS 8.8) | needs authenticated Author/Contributor |
| Eduma 3.5.2 | CVE-2025-39460 missing auth ≤5.6.4, fixed 5.6.5 (CVSS 5.3) | no auth seen; 4+ yrs behind |
| WooCommerce 4.8.0 | CVE-2021-32790 blind SQLi, fixed 4.8.1 (CVSS 4.9) | requires admin / API keys |

Compensating controls are solely the SiteGround WAF (403/52 B blocks on license.txt, readmes, .env, uploads listing; case-sensitive rules) and a 21-bit SHA-1 proof-of-work captcha on unauthenticated REST [PDF-A-08 §7.3]. Abate side, first-pass [D] not re-verified [PDF-A-09]: Hostinger origin 147.93.99.216 (hcdn), PHP 8.2.36 / LiteSpeed, MariaDB 12.3.4 reachable on 3306 (auth required), `/error_log` readable, no security headers; abateas.com WordPress (REST post 4074 public) with Elementor 4.4.1 + Site Kit 1.190.0 [PDF + backup].

## 6. Naming families & chronology

- **SAIA family** — saiac.ch (initials + "c" + Swiss ccTLD), result.saiac.ch, saiaedu.co. The two live SAIA sites are not hyperlinked in HTML; the link is identical copy, fees, name and person-name overlap [PDF-A-07 §6.2].
- **Abate family** — abateinstitutions.com (institution), abateas.com (company), abatehospital.com (hospital); all mail funnels through `@abateas.com` (backup shows `edu@`, `hospital@`, `insurance@`, `pmna/clt/knr hospital@abateas.com`) [PDF-A-07; js_analysis.json emails].
- **Results family, three generations of one unfinished service** — examresults.app (dead: NXDOMAIN, 0 CT entries) → result.saiac.ch (4-byte `TEST` since ≥ 2024-08-15) → WP page 8072, whose `checkResult()` fetches the literal placeholder `YOUR_GOOGLE_SCRIPT_DEPLOYMENT_URL`; `/results` (8039) holds 17 examresults.app links, `/result` (8006) 14 (rid 0–16 minus 3) [PDF-A-08 §7.2].
- **Chronology** — saiac.ch 2018-04-30 (3½ years after FOSC, yet earliest WP pages are 2015-10 Eduma demo content) → abateas.com 2021-06-25 [live probe] → abateinstitutions.com + abatehospital.com 2023-05-26 → result.saiac.ch LE cert 2026-12-02T15:52:03Z (certspotter: 4 issuances total for saiac.ch; 0 for examresults.app) [PDF-A-07 §6.2 + live registration dates].

## 7. What the infrastructure proves — and does not prove

**Proves (captured data):** (1) one Zoho Forms account, `virtualoffice10636`, collected both SAIA-OD and Abate admission intakes simultaneously, cross-wiring programmes and campuses across both brands [PDF-A-06 §5.2, corroborated by 81 captured Abate pages]; (2) one SalesIQ tenant runs live chat for both Abate domains (identical 36-char org prefix) [Note 19 §3]; (3) the Bahrain front's `saiaservices` org self-identifies by slug with SAIA Educational Support Services W.L.L (CR 143046-1), the 45% associate of BSE-listed Abate AS [live fetch + Note 18]; (4) the Shone-named form account on saiac.ch is consistent with Shone Softech LLP, whose partners are Abate's founder and the Al Salama Eye Hospital director [PDF-A-04/05]; (5) both brands outsource web ops to the same Kozhikode vendor cluster (Mentegoz marks abateas.com; Shone Softech maintains SAIA's web presence) [Note 19 §6, SAIA 09].

**Does not prove:** no shared server, IP, nameserver or analytics exists between the SAIA and Abate properties — the link is at the SaaS-tenant and people level, not hosting level (dossier's honest negative, §2 above); who registered `virtualoffice10636` or `saiaservices` — Zoho publishes no ownership, and that specific link is supplied instead by the Shone account name and people overlaps [PDF-A-06 §5.2]; saiac.ch's client-side form/tracker layer — zero retrievable HTML in this vault, so the "virtual office" string seen by the vault owner remains user-reported (Evidence 01 #14); Wayback status of any URL — archive.org is unreachable from this sandbox (verified 2026-12-18); the only archive evidence available is what the dossier reports (e.g. home text matching the 2022-02-09 Wayback snapshot, difflib ratio 1.0 [PDF-A-08 §7.2]).

## Connections — detective pass

- [[PDF-A-07 - 6-Domain-Infrastructure-Familiarity]] — the familiarity-in-names conclusion this note underpins.
- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — the saiac.ch stack details (WP 5.6, SiteGround).
- [[PDF-A-09 - 8-Technical-Fingerprint-abateinstitutions-co]] — the Abate-side stack and tracker ids.
- [[08 - Methodology - How We Found It]] — the RDAP/dig commands that produced this note's rows.
- [[SAIA 07 - Linked Domains and Partners]] — the linked-domain inventory from the sai·ac side.
- [[19 - Forms Widgets and Tracker Fingerprints]] — the widget/tracker inventory incl. the b53d029d SalesIQ prefix.
- [[PDF-C-12 - CHAPTER-X-INFRASTRUCTURE-FORENSICS]] — the researcher's own infrastructure forensics mirrors these probes.
- [[PDF-A-10 - 9-Master-Timeline-2010-2026]] — the registration/migration dates (2018-04-30, 2023-05-26) on the master timeline.
