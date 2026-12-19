---
title: "CHAPTER X • INFRASTRUCTURE FORENSICS"
source: "The Huge Abate OD Files — Special Investigative Edition (40 pp, editor: Janarthan Veeramani, captures ≤ 2026-12-18)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate, od]
created: 2026-12-19
updated: 2026-12-19
---

← Back to [[Evidence Master]]

# PDF-C-12 - CHAPTER-X-INFRASTRUCTURE-FORENSICS — CHAPTER X • INFRASTRUCTURE FORENSICS


CHAPTER X           •   INFRASTRUCTURE FORENSICS

Domain & Hosting: Why a ‘Swiss University’ Uses
GoDaddy & SiteGround
Real Swiss universities run on dedicated academic networks and regulated domains. SAIA’s digital footprint
looks like a small commercial WordPress account — and its renewal history tells a quiet story of its own.



E      very accredited Swiss university leaves an unmistakable digital signature. Institutions recognised under
       federal law operate on dedicated higher-education networks (such as Switzerland’s national research network,
        SWITCH), maintain verifiable registrar governance, publish working email servers, and keep live academic
verification portals. Open the DNS records for saiac.ch and saiaedu.co , and you see something completely
different.




FIG. 10.1 A paper-cut view of the digital reality: a miniature Swiss academy perched on a shared consumer web-hosting
rack labeled GoDaddy and SiteGround, with one cable leading to a tiny monitor reading TEST.


The Complete Hostname & Hosting Map

 HOSTNAME               ROLE              REGISTRAR / DNS                  HOSTING / CURRENT STATE

 saiac.ch               Main SAIA         GoDaddy (reg. 2018-04-           SiteGround nginx ( 35.213.184.30 );
                        site (WP 5.6)     30 ); NS                         SPF includes secureserver.net
                                          siteground.net                   (GoDaddy).

 host.saiac.ch          Legacy email      CNAME                            Leftover GoDaddy SMB email redirect
                        alias             email.secureserver.n             ( 15.197.155.180 ); MX = Google
                                          et                               Workspace.

 result.saiac.          “Results”         A 35.213.184.30 ; LE             Serves 4 bytes: TEST ( Last-
 ch                     portal            cert 2026-12-02                  Modified: 13 Nov 2020 ).

 examresults.a          Old results       DoH Status 3                     NXDOMAIN — zero Certificate
 pp                     portal                                             Transparency entries ever issued.




Independent Optometry Investigation · Public Records & Primary Captures (Dec 2026)                             Page 21 of 40

T H E A B AT E O D F I L E S · S P E C I A L I N V E S T I G AT I V E E D I T I O N   JANARTHAN VEERAMANI




 HOSTNAME               ROLE              REGISTRAR / DNS                  HOSTING / CURRENT STATE

 saiaedu.co             Bahrain SAIA      GoDaddy NS                       Zoho Sites 2.0 on AWS Global Accelerator;
                        front             ( domaincontrol.com )            no MX email record; 12/13 pp frozen at
                                                                           2021.

 abateinstitut          Abate colleges    RDAP reg. 2023-05-26             Hostinger ( NS1/NS2.DNS-
 ions.com               site              (exp. 2027-05-26 )               PARKING.COM ); separate box from
                                                                           saiac.ch .

 abateas.com            Abate             Hostinger box                    WordPress/Elementor (Mentegoz); hosts
                        corporate WP                                       2026 convocation post 4074 .


Why GoDaddy & SiteGround — And What It Actually Proves
Why do both saiac.ch and saiaedu.co sit on GoDaddy nameservers/registrars (with saiac.ch pointing to
SiteGround shared hosting and carrying GoDaddy’s secureserver.net email leftover)? Because it is cheap,
fast, and requires zero institutional vetting. Any individual with a credit card anywhere in the world — Dubai,
Kerala, or Manama — can register a .ch or .co domain on GoDaddy in five minutes, install WordPress with a
$59 Eduma theme, and call the site an “academy.”

Notice one revealing timestamp in Certificate Transparency logs: on 2 December 2026, automated Let’s Encrypt
renewals issued fresh TLS certificates for both *.saiac.ch and *.result.saiac.ch — meaning someone is
still paying to keep the lights on, even while result.saiac.ch continues serving the exact four-byte word
 TEST from November 2020. And saiaedu.co has no MX record at all, meaning it isn’t configured as a
functioning mail domain.


  H O N E S T F O R E N S I C D I S T I N C T I O N — W H AT H O S T I N G D O E S & D O E S N O T
  PROVE
  What it proves: Neither SAIA domain is operated on Swiss higher-education infrastructure; the domains look like
  lightweight commercial brochure sites kept alive on consumer hosting.
  What it does not prove: Shared hosting itself is not shared between SAIA and Abate. saiac.ch sits on
  SiteGround, while Abate sits on Hostinger — zero shared IP, zero shared GA4/pixel. The SAIA–Abate connection
  lives in the shared Zoho account, the Shone bridge, the MCA director overlap, the Bahrain associate equity,
  and the 2026 convocation stage.




Independent Optometry Investigation · Public Records & Primary Captures (Dec 2026)                         Page 22 of 40

T H E A B AT E O D F I L E S · S P E C I A L I N V E S T I G AT I V E E D I T I O N       JANARTHAN VEERAMANI


## Cross-check with our live verification (2026-12-18)

Our RDAP/dig probes match: saiac.ch reg 2018-04-30 via GoDaddy, SiteGround NS on 35.213.184.30; Abate trio on Hostinger (2023-05-26); saiaedu.co on GoDaddy NS / Zoho Sites. And the honest negative stands: no shared server — "the familiarity is in names, forms, directors, and people." See [[10 - Infrastructure and Domain Fingerprints]] and [[Search Information/abate/20 - Web Backup Rendering Audit]].

## Connections — detective pass

- [[PDF-A-27 - 16-Why-has-the-exam-results-pipeline-never-w]] — result.saiac.ch 4-byte TEST page (Nov 2020) and the never-working pipeline.
- [[PDF-B-06 - Chapter-5-Frozen-Websites-Dead-End-Exam-Resu]] — the same dead-end story.
- [[SAIA 07 - Linked Domains and Partners]] — saiaedu.co, the Bahrain-front domain.
- [[10 - Infrastructure and Domain Fingerprints]] — reg 2018-04-30, SiteGround 35.213.184.30, Abate on Hostinger 2023-05-26.
