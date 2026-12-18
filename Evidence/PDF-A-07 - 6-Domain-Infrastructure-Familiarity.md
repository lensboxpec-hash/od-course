---
title: "6. Domain & Infrastructure Familiarity"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk (verbatim)
tags: [evidence, pdf, verbatim, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-07 - 6-Domain-Infrastructure-Familiarity — 6. Domain & Infrastructure Familiarity

> [!info] Verbatim extraction
> Extracted with `pdftotext` from **SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)**, uploaded by the researcher on 2026-12-18. Preserved as-is — nothing deleted or reworded (page headers/footers stripped). ≈ PDF pages 12–14.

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
