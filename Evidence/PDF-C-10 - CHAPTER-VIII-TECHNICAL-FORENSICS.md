---
title: "CHAPTER VIII • TECHNICAL FORENSICS"
source: "The Huge Abate OD Files — Special Investigative Edition (40 pp, editor: Janarthan Veeramani, captures ≤ 2026-12-18)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate, od]
created: 2026-12-19
updated: 2026-12-19
---

← Back to [[Evidence Master]]

# PDF-C-10 - CHAPTER-VIII-TECHNICAL-FORENSICS — CHAPTER VIII • TECHNICAL FORENSICS


CHAPTER VIII           •   TECHNICAL FORENSICS

Dead Portals, Template Ruins, and WordPress Time
Capsules
The software behind a real accredited university is built to survive audits and serve thousands of students.
The software behind SAIA looks like a weekend template left running on autopilot.



I    nspect the two SAIA websites technically, and a stark picture emerges: neither behaves like an active academic
     institution. Both look like abandoned brochure sites whose payment and admissions hooks keep running.

1. saiac.ch : Frozen in 2020 with Demo
Leftovers
Hosted on SiteGround ( 35.213.184.30 , registered 30
April 2018), saiac.ch runs an ageing, unpatched
WordPress stack straight out of late 2020: WordPress 5.6,
WooCommerce 4.8.0 , WPBakery 5.5.4.1 , Slider
Revolution 5.4.8 , Contact Form 7 5.3.1 , Eduma
theme 3.5.2 , and Yoast SEO 15.4 . (Passive CVE
                                                                 FIG. 8.1 Dead results pipeline: NXDOMAIN, a 4-byte
mapping flags substantial known exposure on unpatched
                                                                 TEST file, and an unfilled Google Script placeholder.
2020 plugins; zero active testing was performed.)

    Four bizarre WooCommerce items: £3,000, £3,200 (named “Product Course 1” test), £9, and £9.50.
    Unrelated Hungarian files: Two .docx documents from Pázmány Péter Catholic University (PPKE) in Hungary
    (IDs 6093 / 6094 ) left inside the media library.
    Broken results pipeline: examresults.app returns NXDOMAIN. result.saiac.ch has served a 4-byte
    TEST string since 13 Nov 2020 (archived on Wayback from ≥15 Aug 2024). Page 8072 literally prints
    YOUR_GOOGLE_SCRIPT_DEPLOYMENT_URL .


2. saiaedu.co : “Jack Gutierrez” and Al Salama’s Slip
Running on Zoho Sites 2.0 (Manama CR 143046-1 , phone +973 3773 3916 , no MX email record),
 saiaedu.co has a 13-page sitemap where 12 pages were last modified in 2021 and only the homepage was
touched on 2026-02-06 . Its live /subjects page still carries Zoho’s unedited demo filler: “JACK
GUTIERREZ $200 Learn Spanish.”

Even more revealing is a line left untouched on saiaedu.co/b-sc-interior-design : “we – Al Salama Eye
Research Foundation started a new course to create Best Interior Designers.” In one unedited copy-paste, the
Bahraini “Swiss” support firm forgot to speak in the third person — and admitted out loud that it is Al Salama.

3. Abate’s Three Modern Web Stacks
By contrast, Abate’s Indian marketing machine is alive, modern, and actively optimised across 448 mirrored pages:
abateinstitutions.com (180 pages), abatehospital.com (146 pages), and abateas.com (122 pages,
WordPress/Elementor built with Mentegoz Technologies — ashique@mentegoz.in — carrying a spoofed
header claiming “WordPress 7.1.5”).




Independent Optometry Investigation · Public Records & Primary Captures (Dec 2026)                           Page 19 of 40

T H E A B AT E O D F I L E S · S P E C I A L I N V E S T I G AT I V E E D I T I O N    JANARTHAN VEERAMANI


## Cross-check with our live verification (2026-12-18)

Our RDAP/dig probes match: saiac.ch reg 2018-04-30 via GoDaddy, SiteGround NS on 35.213.184.30; Abate trio on Hostinger (2023-05-26); saiaedu.co on GoDaddy NS / Zoho Sites. And the honest negative stands: no shared server — "the familiarity is in names, forms, directors, and people." See [[10 - Infrastructure and Domain Fingerprints]] and [[Search Information/abate/20 - Web Backup Rendering Audit]].

## Connections — detective pass

- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — the same saiac.ch stack findings.
- [[PDF-A-28 - 17-Why-has-saiac-ch-been-frozen-on-WP-5-6-Wo]] — WP 5.6 freeze and the demo-shop remnant.
- [[10 - Infrastructure and Domain Fingerprints]] — SiteGround 35.213.184.30 and friends.
- [[06 - The Middlemen - Shone and Mentegoz]] — the Mentegoz WP 7.1.5 header spoof.
