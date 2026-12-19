---
title: Domain Index - saiac.ch
tags:
  - saia
  - dns
  - domain-index
  - backup
created: 2026-12-18
updated: 2026-12-18
---
# Domain Index — saiac.ch

Domain index for **saiac.ch** (Swiss American International Academy, SAIA, Geneva), compiled 2026-12-18 as part of the website-backup project. The live site serves a SiteGround CAPTCHA to all automated requests; no content could be fetched directly and no bypass was attempted. All DNS/HTTP values below are live probe output dated 2026-12-18 unless marked otherwise.

## At a glance

| Field | Value |
| --- | --- |
| Domain | saiac.ch (apex), www = CNAME to apex |
| IPv4 | 35.213.184.30 (no AAAA / IPv6) |
| Hosting | SiteGround cloud server on Google Cloud, Singapore (SGP23) |
| DNS provider | SiteGround (ns1/ns2.siteground.net) |
| Mail | Google Workspace (MX); SPF references secureserver.net |
| Registrar | Unknown (.ch registry does not publish it; lookup blocked) |
| HTTPS certs | Let's Encrypt; first seen in CT logs 2018-12-31 |
| Live status | Online, but CAPTCHA-challenged for automated access |
| Operator | Sole proprietorship "Swiss American International Academy, F. Gataby", UID CHE-395.785.140, Genève |
| Wayback coverage | Zero snapshots of any saiac.ch URL |

## DNS records (re-verified 2026-12-18)

**A / AAAA / CNAME**

| Name | Type | Value | TTL |
| --- | --- | --- | --- |
| saiac.ch | A | 35.213.184.30 | 14400 |
| saiac.ch | AAAA | (none) | — |
| www.saiac.ch | CNAME | saiac.ch | 10 |
| result.saiac.ch | A | 35.213.184.30 | 14400 |
| mail.saiac.ch | A | 35.213.184.30 | 10 |
| webmail.saiac.ch | A | 35.213.184.30 | 10 |
| ftp.saiac.ch | A | 35.213.184.30 | 86400 |

**NS / SOA / CAA**

| Name | Type | Value |
| --- | --- | --- |
| saiac.ch | NS | ns1.siteground.net |
| saiac.ch | NS | ns2.siteground.net |
| saiac.ch | SOA | ns1.siteground.net. root.sgp23.siteground.asia. 2020111474 86400 7200 3600000 86400 |
| saiac.ch | CAA | (none) |

SOA host `root.sgp23.siteground.asia` and serial 2020111474 identify the SiteGround **SGP23** server (Singapore); zone serial unchanged since 2020.

**MX (Google Workspace)**

| Priority | Host |
| --- | --- |
| 1 | aspmx.l.google.com |
| 5 | alt1.aspmx.l.google.com |
| 5 | alt2.aspmx.l.google.com |
| 10 | alt3.aspmx.l.google.com |
| 10 | alt4.aspmx.l.google.com |

**TXT**

| Value | Note |
| --- | --- |
| `v=spf1 include:secureserver.net -all` | SPF permits secureserver.net (GoDaddy), while MX is Google — mismatch worth noting |
| `google-site-verification=--YL96CYTf5_87nbLB-L075Mng8VvD5pvtCcyMTv1Iw` | Google Search Console property |
| `google-site-verification=oRK7VIs38cnKdFrI-VhGepTnmffAIC7i-tHu1tSxlC0` | Google Search Console property |

## Subdomains

| Subdomain | Status | Method | Notes |
| --- | --- | --- | --- |
| www.saiac.ch | Resolves | DNS probe | CNAME → saiac.ch |
| mail.saiac.ch | Resolves | DNS probe | → 35.213.184.30 |
| webmail.saiac.ch | Resolves | DNS probe | → 35.213.184.30 |
| ftp.saiac.ch | Resolves | DNS probe | → 35.213.184.30 |
| result.saiac.ch | Resolves | **CT logs** (not found by name guessing) | → 35.213.184.30; wildcard `*.result.saiac.ch` also in CT logs; likely results portal |
| result.saiac.ch (wildcard) | Observed | CT logs | `*.result.saiac.ch`, 6 certs |
| (wildcard) | Observed | CT logs | `*.saiac.ch`, 5 certs |

**Certificate Transparency (crt.sh, q=%25.saiac.ch, 134 entries, queried 2026-12-18):** unique SAN/CN names = saiac.ch (7 certs), www.saiac.ch (2), result.saiac.ch (6), *.result.saiac.ch (6), *.saiac.ch (5). All issuers are Let's Encrypt (X3, R3, R10–R13, YR1, YR2). First not_before 2018-12-31; latest 2026-10-03. `result.saiac.ch` was **new** — it resolves via DNS but had not appeared in earlier name-probing.

**Probed and NOT resolving (DNS, 2026-12-18):** smtp, imap, api, portal, shop, remote, owa, autodiscover, dev, staging, test, lms, learn, exam, student, results, news, cdn, img, assets, wp, admin, cpanel, webdisk, cloud, eschool, elearning, admission, courses, blog, events, moodle, canvas, auth, login, registration, saia. (blog / events / news / results exist as site *paths*, not subdomains.)

## IP and hosting

| Field | Value |
| --- | --- |
| IP | 35.213.184.30 |
| PTR | 30.184.213.35.bc.googleusercontent.com |
| Network | AS15169 Google LLC; ARIN NET-35-208-0-0-1 "GOOGLE-CLOUD", direct allocation 35.208.0.0–35.247.255.255, "in use by Google Cloud customers" |
| Geo | Singapore (SG), loc 1.2897,103.8501 |
| Interpretation | SiteGround's SG cloud platform runs on Google Cloud; the Singapore server matches SOA `root.sgp23.siteground.asia` and low-latency routing for Asian visitors |

## Registration data

- .ch has **no public RDAP**: `https://rdap.org/domain/saiac.ch` → HTTP 404 "No RDAP service is available for this resource"; `rdap.switch.ch` unreachable from this network (connection failed).
- Port-43 whois `whois.nic.ch` refused this client: "Requests of this client are not permitted. Please use https://www.nic.ch/whois/". The NIC SWITCH web whois is **CAPTCHA-gated** (image challenge, not automated).
- NIC SWITCH policy note on the whois page: since 1 January 2021 personal data of .ch holders is **no longer disclosed**; a registered .ch domain shows only registrar/technical info.
- who.is returned HTTP 403; whois.com showed an interstitial security check. Web search surfaced no registrar or creation-date record for saiac.ch.
- **Registrar: unknown.** Holder data: private by registry policy. Inference (clearly not authoritative): first CT certificate dated 2018-12-31 → domain in use since at least late 2018.
- Swiss UID register (verified earlier): sole proprietorship "Swiss American International Academy, F. Gataby", UID CHE-395.785.140, IDE CH-660.3.297.014-9, active, c/o Cofidest SA, rue de l'Athénée 24, 1206 Genève.

## Technology fingerprint

| Signal | Evidence |
| --- | --- |
| Server | nginx (HTTP/2 202 responses) |
| Platform | SiteGround WordPress hosting (SGP23 server, sg-captcha protection, SG Optimizer behavior) |
| CMS | WordPress — /wp-login.php and /wp-content respond to the same SG challenge; WooCommerce shop (`/shop`) and The Events Calendar (`/events`) appear in the search index |
| Shop | Google Business Profile lists shop with currency (CHF) — per earlier search-index review |
| Feed | RSS at /feed (blocked to automation like the rest of the site) |
| Contact (from indexed /bsm page) | info@saiac.ch, +41 795210179 |

## Access-block documentation (live site)

All automated HTTPS requests to saiac.ch (/, /feed, /shop, /events, /wp-content, /wp-login.php) return **HTTP/2 202** with `content-type: text/html` and these headers:

```
server: nginx
sg-captcha: challenge
x-robots-tag: noindex
set-cookie: nevercache-b39818=Y;Max-Age=-1
host-header: 8441280b0c35cbc1147f8ba998a563a7
x-proxy-cache-info: DT:1
cache-control: no-store,no-cache,max-age=0
```

The 167-byte body is a meta-refresh redirect to `/.well-known/sgcaptcha/?r=%2F&y=ipr:<client-ip>:<unix-ts>` (y=ipc variant on /feed), which loads a SiteGround challenge page (HTTP 200, ~11.7 KB) and falls back to `/.well-known/captcha/` — an image CAPTCHA that requires a human. **No bypass was attempted; raw responses were not mirrored.** Evidence excerpt saved to `saiac.ch-captcha-evidence.txt` in this folder. Consequence: no live-content capture; backup must rely on search-index URLs and other sources. Note also `x-robots-tag: noindex` is served to challenged (non-verified) clients.

## Known URLs (search index, 2026-12-18)

`/` · `/about` · `/account` · `/apply-now` · `/bem` (Bachelor of Event Management area) · `/bsm` (Bachelor in Software Engineering and Management) · `/blog` · `/business-collaborative-partner` · `/contact-us` · `/events` · `/news` · `/result` · `/results` · `/shop` (WooCommerce) · `/feed` (RSS) · `/wp-login.php` — 16 URLs; all return the SG challenge to automation.

## Linked domains DNS (2026-12-18)

| Record | saiaedu.co | www.saiaedu.co |
| --- | --- | --- |
| A | 3.33.251.168, 15.197.225.128 — AS16509 Amazon (awsglobalaccelerator.com PTR, Ashburn US) | CNAME → zhs.zohosites.com → 136.143.189.12 (AS2639 ZOHO, Seattle US) |
| NS | ns37.domaincontrol.com, ns38.domaincontrol.com (GoDaddy) | (same zone) |
| MX | (none at apex) | query answered with the zhs.zohosites.com CNAME |

saiaedu.co (GoDaddy-registered, fronted by AWS Global Accelerator, website served by Zoho Sites) is linked from saiac.ch branding as the academy's secondary/legacy domain.

## Checked and not found

- IPv6 (AAAA) records for apex and www: none. CAA records: none. Apex MX for saiaedu.co: none.
- Non-resolving subdomains: the 37-name list above.
- Wayback Machine (CDX matchType=domain): zero snapshots of any saiac.ch URL (checked 2026-12-18).
- Public .ch RDAP/whois data: not obtainable (no RDAP service; whois refused/CAPTCHA-gated; holder data withheld by registry policy since 2021).

## Tools

dig (DNS), curl (HTTP/RDAP/crt.sh/ipinfo/ARIN RDAP), python3 socket port-43 whois, crt.sh JSON, z-ai web_search — all run 2026-12-18. DNS TTLs as captured on that date.
