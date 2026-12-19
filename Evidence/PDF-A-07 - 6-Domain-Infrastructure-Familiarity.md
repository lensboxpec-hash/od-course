---
title: "6. Domain & Infrastructure Familiarity"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-07 - 6-Domain-Infrastructure-Familiarity — 6. Domain & Infrastructure Familiarity


6. Domain & Infrastructure Familiarity
6.1 Hostname Map
 Hostname                    Role               Registered      DNS / Host              Notes
 saiac.ch                    Main “SAIA” site   2018-04-30      A 35.213.184.30         GoDaddy
                             (WP)               (RDAP)          (SiteGround, nginx); NS registrar;
                                                                 ns1/ns2.siteground bucket
                                                                .net ; no AAAA           8441280b…
 www.saiac.ch                Alias              —               301 → apex              Bucket
                                                                                           6b7412fb…

 result.saiac.ch             “Results” host     subdomain       A 35.213.184.30 ; LE 4 bytes TEST
                                                                cert issued 2026-12-02 (Nov 2020)
 mail/webmail/ftp/s          Service aliases    —               A 35.213.184.30        SiteGround
 sh                                                                                    edge
 host.saiac.ch               Email host         —               CNAME                  Leftover
                                                                 email.secureserver GoDaddy mail
                                                                .net →
                                                                 15.197.155.180
 saiaedu.co                  Bahrain SAIA front —   A 3.33.251.168 /                       Zoho Sites;
                                                     15.197.225.128                        same copy/fees
                                                    (AWS); NS GoDaddy
 abateinstitutions. Abate group site 2023-05-26 NS NS1/NS2.DNS-                            4 client-*-
 com                                 (exp. 2027-05- PARKING.COM                            prohibited
                                     26)            (Hostinger)
 abateas.com        Abate WordPress —               Shares Hostinger box                   REST post 4074
                                                    (first-pass)                           (2026)
 abatehospital.com  Abate hospital   —              Same IP per first-pass                 Not re-verified
                    vhost                            [D]
 examresults.app    Old results host —              NXDOMAIN (DoH                          Linked from
                                                    Status 3); no CT cert                  /results

 forms.zohopublic.c Forms host       —              Third party                            3 accounts
 om                                                                                        mapped
6.2 Naming Families & Registration Chronology
   SAIA family: saiac.ch (initials + “c” + Swiss ccTLD), result.saiac.ch , saiaedu.co . The two live
   sites are not hyperlinked to each other in HTML; the link is identical copy, fees, name, and person-name
   overlap.
   Abate family: abateinstitutions.com , abateas.com , abatehospital.com — institution,
   company, hospital; shares the @abateas.com mailbox.
   Results family: examresults.app (dead) vs result.saiac.ch ( TEST ) vs page 8072 placeholder —
   three generations of the same unfinished service.
   Chronology: saiac.ch registered 2018-04-30 (3½ years after FOSC, yet earliest WP pages date to
   2015-10 Eduma demo content). abateinstitutions.com registered 2023-05-26. result.saiac.ch
   LE cert issued 2026-12-02 while still serving the 2020 TEST file. CT (certspotter) for saiac.ch : 4
   issuances, latest 2026-12-02T15:52:03Z ; examresults.app has 0 CT entries. [A]




6.3 DNS / TLS Envelope & Edge / WAF Behaviour ( saiac.ch )
DNS/TLS: A 35.213.184.30 (no AAAA); MX Google Workspace ( aspmx.l.google.com + alt1–alt4);
TXT 2× google-site-verification + SPF v=spf1 include:secureserver.net -all ; DMARC
 v=DMARC1; p=none; aspf=r; adkim=r; ; CAA none. TLS: Let’s Encrypt YR1, CN *.saiac.ch , valid
 2026-12-02 → 2027-03-02 , serial 057CDF7C099AA7FCD0316CDDEE2F7E85660D . Subdomain brute
(~80 labels): www, mail, webmail, ftp, ssh, result resolve to 35.213.184.30 ; no wildcard.
 Probe                                  Status Size        Meaning
  /license.txt , readme.txt, .env ,     403      52 B      SiteGround WAF block ( 403 -
 uploads listing                                           Forbidden )

 Unknown path (e.g. /nope-xyz )         200      36,674 B WP theme soft-404 (“Nothing Found”)
 Unknown REST route                     404      114 B     {"code":"rest_no_route", ...}

 Protected REST ( settings ,            401      —         Auth required
  revisions , block-types )

  /wp-json/wp/v2/types without          202      193 B     SiteGround PoW wall ( sg-captcha )
 cookie
  /xmlrpc.php                           rc 92    0B        TLS reset at the edge
  /wp-cron.php                          200      0B        Host-header bucket 6b7412fb…
  /wp-json/wccom-                       400      —         {"code":"no_access_token",...}
 site/v1/installer
 /WP-CONFIG.PHP.BAK                       404      —          Case-sensitive WAF rule
 /wc/store/cart       & products /        200 /    —          Woo Store API partly public
 categories                               404
What the infrastructure does not show: No shared hosting, IP, analytics, or nameservers between
saiac.ch     (SiteGround) and abateinstitutions.com (Hostinger). No cross-links in page bodies. The
“familiarity” is in names, forms, directors, and people — not in a shared server.


## Cross-check with our live verification (2026-12-18)

Our independent RDAP/dig probes match this hostname map: saiac.ch registered 2018-04-30 via .ch RDAP with GoDaddy as registrar, SiteGround NS (`ns1/ns2.siteground.net`) on Google Cloud IP 35.213.184.30; abateinstitutions.com and abatehospital.com both registered 2023-05-26 on Hostinger dns-parking NS; abateas.com registered 2021-06-25 (GoDaddy + Cloudflare NS); saiaedu.co NS = domaincontrol.com (GoDaddy). Tracker inventory from our backup: GA `G-DSFTVWCW5B` (institutions), `G-C49FMFWT28` (hospital), FB pixels `962220519227209` / `1452372030429087` / `1782313885949846`, and abateas.com meta author `ashique@mentegoz.in` (the "Mentegoz" web agency — a lead beyond this PDF).

## Connections — detective pass

- [[10 - Infrastructure and Domain Fingerprints]] — the same hostname map and chronology: saiac.ch 2018-04-30 → abateas.com 2021-06-25 → 2023-05-26 pair → LE cert 2026-12-02T15:52:03Z; G-DSFTVWCW5B / GTM TSZKLC92 rows.
- [[Domain Index - saiac.ch]] — live DNS probes: A 35.213.184.30 (no AAAA), result.saiac.ch and mail/webmail/ftp aliases all on the same IP.
- [[18 - Registration and Legal Entities Map]] — RDAP row: saiac.ch registered 2018-04-30 via GoDaddy, SiteGround NS, Google Cloud 35.213.184.30.
- [[DOMAIN-SETUP]] — the 2023-05-26 / 2027-05-26 pair on ns1/ns2.dns-parking.com (Hostinger) and abateas.com 2021-06-25 behind Cloudflare.
- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — sibling deep-dive: pages 12–8072 all authored by user 14 mohammed shibili; page 8072's literal YOUR_GOOGLE_SCRIPT_DEPLOYMENT_URL; 17 examresults.app links on /results.
- [[PDF-A-09 - 8-Technical-Fingerprint-abateinstitutions-co]] — sibling deep-dive: RDAP 2023-05-26T06:25:43Z, GA4 G-DSFTVWCW5B, GTM TSZKLC92, REST post 4074, edu@abateas.com.
- [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]] — the "3 accounts mapped" forms.zohopublic.com row expands to §5.1's five saiac.ch form pages.
- [[PDF-A-27 - 16-Why-has-the-exam-results-pipeline-never-w]] — the examresults.app NXDOMAIN / TEST-since-2024 / page-8072-placeholder question.
- [[PDF-A-28 - 17-Why-has-saiac-ch-been-frozen-on-WP-5-6-Wo]] — the WP 5.6 / Woo 4.8.0 / Eduma 3.5.2 freeze question behind §6.1's stack notes.
- [[SAIA 03 - Software Engineering and Portfolio]] — the same frozen stack behind the shop/portfolio: WordPress 5.6, WooCommerce 4.8.0, Eduma 3.5.2, CF7 form 7335 on SiteGround.
- [[SAIA 07 - Linked Domains and Partners]] — the same hostname map cross-referenced, incl. saiaedu.co AWS A records + GoDaddy NS on Zoho Sites 2.0.
- [[08 - Methodology - How We Found It]] — the independent RDAP/dig probes that matched this hostname map.
- [[19 - Forms Widgets and Tracker Fingerprints]] — tracker rows behind the Abate family: GA4 G-DSFTVWCW5B, FB pixel 962220519227209, widgetcode siqb53d029d….
- [[PDF-C-10 - CHAPTER-VIII-TECHNICAL-FORENSICS]] — technical-forensics chapter covering 35.213.184.30, result.saiac.ch and the Eduma demo stack.
- [[PDF-C-12 - CHAPTER-X-INFRASTRUCTURE-FORENSICS]] — infrastructure-forensics chapter carrying the same dates (2018-04-30, 2023-05-26) and the same IP.
