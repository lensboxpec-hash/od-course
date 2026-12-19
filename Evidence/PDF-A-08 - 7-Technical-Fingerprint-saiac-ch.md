---
title: "7. Technical Fingerprint — saiac.ch"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk (verbatim)
tags: [evidence, pdf, verbatim, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-08 - 7-Technical-Fingerprint-saiac-ch — 7. Technical Fingerprint — saiac.ch

> [!info] Verbatim extraction
> Extracted with `pdftotext` from **SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)**, uploaded by the researcher on 2026-12-18. Preserved as-is — nothing deleted or reworded (page headers/footers stripped). ≈ PDF pages 14–16.

7. Technical Fingerprint — saiac.ch
7.1 Stack & Versions (From Live HTML / Asset Evidence)
 Component                Version                      Evidence
 WordPress core           5.6 (Dec 2020)               Generator meta; /readme.html 200 (7,278 B)
 Theme                    Eduma 3.5.2 + eduma-          eduma/style.css ; child CSS .bg-red
                          child                        #ee4036 , .saia-button

 WooCommerce              4.8.0                        Generator meta; Store API live
 WPBakery ( js_composer ) 5.5.4.1                      Body class js-comp-ver-5.5.4.1
 Slider Revolution        5.4.8 (10.06.2018)           Plugin JS header; settings.css 5.4.5
 Contact Form 7           5.3.1                         _wpcf7_version on /contact-us (form
                                                       7335)
 Yoast SEO                        15.4                 Meta / generator





 Component                        Version                Evidence
 LearnPress / Sensei /            Present (ver. unknown) REST types / asset paths / base64 shortcode
 Events / IG / miniOrange                                (page 2958)
 SiteGround edge cache            Active                  x-cache-enabled: True ; x-proxy-cache:
                                                            HIT/BYPASS
 Default themes                   2021, 2020, 2019 (200) 2017/2016/2015 = 404
 Security headers                 None                   No HSTS / CSP / X-Frame-Options
7.2 Content & REST Inventory [A]
   Pages: 25 (IDs 12–8072; dates 2015-10-19 → 2025-03-11 ; every page author 14 mohammed-
   shibili   ), incl.                                ,
                /doctor-of-optometry-old/ /doctor-of-optometry/ /doctor-of-        ,
                        ,               ,                 ,
   optometry-copy/ /od-apply/ /apply-now/ /project-revaluation/ /results/                 ,             ,
                ,        ,       ,
   /result/ /bem/ /bsm/ /business-collaborative-partner/ /account/ /8072-2/      ,               ,           .
   Posts & Taxonomies: 3 posts (2018–2019 eye-health articles; sitemap lists 4 incl. /blog ). 5 categories
   (business 1, medical 1, news 2, technology 0, uncategorized 0); 8 tags (all count 0). Search returns 34 hits
   (25 page, 4 product, 3 post, 1 lesson, 1 course).
   Media: x-wp-total: 252 ; 206 rows via REST (168 jpeg, 36 png, 2 docx). The 2 docx files (IDs 6093,
   6094, 2016-04-20) are byte-identical (MD5 c5051b701a792b3806358f3eab88cbd2 ), Hungarian
   Holocaust-philosophy lecture notes, author metadata “PPKE” (Pázmány Péter Catholic University),
   created 2015-09-26, modified 2016-02-25 — before saiac.ch was registered.
   Users & Demo Leftovers: User 14 mohammed shibili ; User 3 WP Hero (demo admin). Template
   placeholders (“Jane Nguyen”, “Ryze Faker”, “ABOUT EDUMA”, “Product Course 1”) remain live.
   Sitemap & WooCommerce Store API: 17 child sitemaps (posts 4, pages 24, events 12, our_team 3,
   testimonials 7, products 5, portfolio 13, course 2, lesson 2, quiz 1, certificate 0, certificate_template 0).
   Woo products: 7632 £3,000 “Graduate of Higher Secondary”, 7587 £3,200 “Product Course 1” (desc
   “test”), 145 Keychains £9.00, 144 Wood postcard £9.50.
   Dead Results Pipeline (Page 8072): HTML/JS checkResult() calls
    fetch("YOUR_GOOGLE_SCRIPT_DEPLOYMENT_URL?regNumber=" + … + "&dob=" + …) — literal
   placeholder. /results (page 8039) has 17 links to examresults.app/gresult.php?rid=N ;
    /result (page 8006) has 14 (combined rid 0–16 minus 3). examresults.app is NXDOMAIN;
    result.saiac.ch has served TEST since at least 2024-08-15; home text matches Wayback 2022-02-
   09 ( difflib ratio 1.0).
7.3 Version → CVE Exposure (Passive Advisory Map — No Active Testing)
 Component                Version Public Advisory                                      Reachable?
 WordPress core           5.6 (2020) 4+ yrs missed patches. CVE-2021-29447             REST users/media
                                     Media XXE (fixed 5.7.1, Author+ & PHP 8);         open; xmlrpc.php
                                     CVE-2022-21661 SQLi (fixed 5.8.3); CVE-           resets TLS; wp-
                                     2021-44223 Update URI RCE (fixed 5.8)             cron.php 200

 Contact Form 7           5.3.1      CVE-2020-35489 unrestricted file upload,          Form 7335 has no file-
                                     fixed 5.3.2 (WPScan CVSS 8.1; NVD 10.0)           upload field
 WPBakery                 5.5.4.1    CVE-2024-5709 Author+ LFI (≤7.7, fixed 7.8,       Needs authenticated
                                     CVSS 8.8); missing auth <8.7.3 (CVSS 4.3);        Author/Contributor
                                     XSS fixes to 9.2
 Eduma theme              3.5.2      CVE-2025-39460 Missing Auth (CWE-862,             No auth seen; 4+ yrs
                                     CVSS 5.3), ≤5.6.4, fixed 5.6.5                    behind




 Component                Version     Public Advisory                                    Reachable?
 Slider Revolution        5.4.8       Outside current 6.x/7.x advisories; older          —
                          (2018)      2014–15 RCE/LFD fixed by 3.0.96/4.1.5;
                                      effectively EOL
 WooCommerce              4.8.0       CVE-2021-32790 blind SQLi via webhook              Requires admin / API
                                      search, fixed 4.8.1 (CVSS 4.9)                     keys
 Yoast / Others           15.4 / unk. Stale; readmes/changelogs 403 via                  —
                                      SiteGround WAF
WAF blocks (403, 52 B): license.txt , plugin readme.txt , changelog.txt , uploads/ listing, /.env ,
 /config.* , /README.md ; case-sensitive ( /WP-CONFIG.PHP.BAK → 404). Bypass attempts ( %2e , // , /./ ,
 %00 , trailing slash, ..;/ ) returned 403/400. Compensating controls are solely SiteGround WAF + 21-bit SHA-1 PoW
captcha.


## Cross-check with our live verification (2026-12-18)

- Mohammed Shibili — our [[Search Information/saiac/SAIA 09 - People Directory]] independently documents him as "IT Consultant @ Swiss American International Academy 2018-2024" (LinkedIn), ex-Shone; the PDF's WP-author data (user 14, all 25 pages) corroborates.
- Fauz Gataby's 2026 convocation keynote as "Director of the Swiss American International Academy" is preserved in our backup of abateas.com page 405 ([[Search Information/abate/17 - People Directory (OSINT)]], [[Search Information/saiac/SAIA 08 - SAIA and ABATE Connection]]).
