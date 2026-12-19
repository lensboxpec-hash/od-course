---
title: "JavaScript, Forms and Tracker Analysis"
tags: [abate, saia, js, zoho, forensics]
created: 2026-12-18
updated: 2026-12-18
---

# 19 — JavaScript, Forms and Tracker Analysis

← Back to [[Search Info Master]] · Related: [[16 - Web Backup and Sources]] · [[18 - Registration and Legal Entities Map]] · [[Evidence/01 - Same Operator - Cross-Domain Evidence|Evidence 01]]

> [!info] Scope — client-side stack, chat widgets, forms and tracking pixels of the three Abate sites (static backups in `Web backup file/`), plus saiaedu.co fetched live 2026-12-18 (`/`, `/contact`, `/doctor-of-optometry`, HTTP 200). saiac.ch has **zero retrievable HTML** in this vault (CAPTCHA-gated + `x-robots-tag` noindex) — see §8.

## 1. Per-site widget / form / GA / FB table

| Site | Pages | Chat (Zoho SalesIQ) | Lead forms | Google Analytics | Facebook Pixel | Platform |
|---|---|---|---|---|---|---|
| abateinstitutions.com | 180 | org prefix `b53d029d0c6cc8b326208ae8ec29e156` (widget `…223bf6fba88c2357891508c197805ea9`) | **Zoho Forms, org `virtualoffice10636`** — 78 pages, 7 forms (§2); legacy PHP `contact-form-submit.php` also present | G-DSFTVWCW5B | 962220519227209 | custom PHP, own admin at `/abate-admin/` |
| abatehospital.com | 146 | same org prefix (widget `…e8abf163c2ba023bde4373d2aa2c65bb`) | **Zoho Forms, same org** — 3 pages, 2 forms (§2) | G-C49FMFWT28 | 1452372030429087 + 1782313885949846 | custom PHP, shared layout |
| abateas.com | 122 | none | Forminator (admin-ajax, form-ids 1185 / 5173) + Elementor forms + `wp-comments-post.php` | none in static HTML (Site Kit 1.190.0 installed, injects live) | none in static HTML | WordPress 7.1.5 + Elementor 4.4.1 (Phlox) |
| saiaedu.co (live 2026-12-18) | 3 fetched | different org — widgetcode `3673a6cd0ddd…cfeb79731b60e202192c2895c9acefb61` | **Zoho Forms, org `saiaservices`** — DoctorofOptometry iframe on /doctor-of-optometry; /contact and / have **no form** | none seen | none seen | **Zoho Sites 2.0** (`<meta name="generator" content="Zoho Sites 2.0…">`) |
| saiac.ch | 0 retrievable | unknown | unknown (user report only, §8) | unknown | unknown | unknown |

Distinct GA + FB IDs per Abate site = separate ad accounts per entity, while the chat widget is shared (§3) — marketing is split, infrastructure is not.

## 2. The two Zoho Forms orgs — the forms-layer signal

- **Abate embeds from org `virtualoffice10636`**: URLs of the shape `https://forms.zohopublic.com/virtualoffice10636/form/<FormName>/formperma/<perma>` appear verbatim in **81 captured pages** (78 abateinstitutions.com + 3 abatehospital.com; 96 embed occurrences total, Python-counted 2026-12-18). The org slug literally reads "virtual office" + number — the same two words the vault owner later reported seeing in saiac.ch page code (§8).
- **SAIA embeds from org `saiaservices`**: live check of https://www.saiaedu.co/doctor-of-optometry (2026-12-18) shows `<iframe class="zpiframe" src="https://forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dEOXb6UO6hgU">`. "saiaservices" matches the Bahrain entity **SAIA Educational Support Services W.L.L** (CR 143046-1 — [[18 - Registration and Legal Entities Map]]).
- Same SaaS platform (`forms.zohopublic.com`), **two different org accounts** — parallel infrastructure, not a shared account. The forms layer mirrors the SalesIQ layer (§3): both brands run Zoho end-to-end, each under its own tenant.

Abate forms inventory (9 distinct forms; full formperma strings grep-verified in `Web backup file/`):

| Form | formperma | Pages (occurrences) |
|---|---|---|
| GetInteriorDesignCourseDetailsFB | `eUUmc7thc4G5DRLicRS9iXXdarIzQctLcCLCvdc-1mY` | 25 (28) |
| GetOptometryCourseDetails1 | `_GPXHd2Qjv-yGg1KmZZW-m9Z7MocgXan5coPUnVV0D0` | 23 (24) |
| GetCourseDetailsCommonFB | `fU-SCN6ldfZnp1x5NVV1PL_l2-wp7ZO0ml8cbC0WGJ8` | 21 (21) |
| GetBArchCourseDetailsFB | `cTfkY4J8OR4TiUybv6X58RWZFcxXhJaNP4nQol21jSg` | 8 (8) |
| AGIApplicationForm | `WwEFuCI5U1NUxKAi-UYoX5rfRU-gmu9B00-4F_CB4Rc` | 7 (7) |
| GetIntegratedOptometryCourseDetailsChennai | `fgMBzRPCnTEADjaff3xtMGgVuZDptEnV3WR47TkNhj8` | 1 (2) |
| AlSalamaInstituteofArchitectureOnlineApplicationFo | `U9rdhtjgBvq3Kn12QeT72yQXrc_n5daefgov7L6SLdk` | 1 (1) |
| BookAnAppointmentInternational | `X6C1MKbL52YYAfKqpz5H47OVH09i0DyUxizUev5YO40` | hospital only, 2 (4) — lasik / presbyond / book-now |
| BookAnAppointment | `Iwg8Y-NhdwoCkT094piJwZcFiApD8O4R7DcBcW5Qi3A` | hospital only, 1 (1) — `pages/201-book-now.html` |

Corroboration attempt (web search, 2026-12-18): quoted formperma strings `bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE…` and `_GPXHd2Qjv-yGg1KmZZW-m9Z7MocgX…` returned **zero indexed results** (422 "no search results") — the forms are exposed only via embedded iframes, never via indexable pages. Same for quoted `"virtualoffice10636" zoho` and `"saiaservices" zoho forms.zohopublic.com` (all snippet-level searches failed; one related query did hit saiaedu.co + saiac.ch programme pages, §8 and Evidence 01).

## 3. SalesIQ org-prefix fingerprint (chat, not forms)

Loaders: `https://salesiq.zohopublic.com/widget` (Abate) vs `https://salesiq.zoho.com/widget` (saiaedu.co); standard inline `id="zsiqchat"` script in all cases.

- abateinstitutions.com widgetcode = `siq` + **`b53d029d0c6cc8b326208ae8ec29e156`** + `223bf6fba88c2357891508c197805ea9` (e.g. `Web backup file/abateinstitutions.com/pages/16-contact.html`).
- abatehospital.com widgetcode = `siq` + **same 36-char prefix** + `e8abf163c2ba023bde4373d2aa2c65bb` (e.g. `Web backup file/abatehospital.com/pages/202-about.html`).
- **One SalesIQ tenant runs the live chat of both Abate sites** (identical account prefix, two per-site widgets) — the strongest same-operator fingerprint in the JS layer.
- saiaedu.co: entirely different 96-hex widgetcode on all three fetched pages → **a different SalesIQ account on the same Zoho platform**; shared platform, not shared account.
- `window.zs_resource_id` on saiaedu.co: `1408137000000002011` (/), `1408137000000002014` (/contact), `1408137000000013161` (/doctor-of-optometry) — one deployment, per-page widget/department resources.

## 4. saiaedu.co live findings (2026-12-18)

- `<meta name="generator" content="Zoho Sites 2.0, https://zoho.com/sites">` on all three pages + `zohocdn.com` asset/stock-image URLs → the whole SAIA Bahrain site is built on Zoho Sites, complementing its Zoho Forms + Zoho SalesIQ.
- /doctor-of-optometry: Zoho Forms iframe (§2) + Google Maps embed for "Block 302, Manama, Kingdom of Bahrain".
- Contacts on all pages: `mailto:info@saiaedu.co`, `tel:+9733773…` / `tel:0097337733916`; /contact shows CR 143046-1, Office 235, Building 479, Road 329, Block 302, Manama.
- **No "virtual office" (or any "virtual") string** on the fetched saiaedu.co pages — the user's saiac.ch observation has no counterpart here.
- sitemap `/sitemap-cms.xml` (lastmod 2026-11-28): 13 pages, programmes = Doctor of Optometry, MS/DO Ophthalmology, Bachelor of Eye Care Management — the same vertical as Abate's optometry funnel (GetOptometryCourseDetails1 above).

## 5. Vendor JS inventory (69 files, from `vendor/` mirrors and CDN paths)

- abateinstitutions.com: jQuery **3.6.1**, Bootstrap **5.1.3** bundle (+ a 5.3.0 copy via jsdelivr), OwlCarousel **2.3.4**, lazysizes **5.3.2**, magnific-popup **1.1.0**, `default-passive-events@2.0.0` (unpkg), custom `js/script.js`.
- abatehospital.com: same stack, jQuery **3.7.1** — a minor version drift that shows the two sites are maintained as separate builds of one template.
- Sources mirrored under `vendor/cdnjs.cloudflare.com/…`, `vendor/unpkg.com`, `cdn.jsdelivr.net`; abateas.com adds `vendor/www.googletagmanager.com` (Google's own gtag template), `cdn.trustindex.io`, `static.cloudflareinsights.com`, `fonts.bunny.net`.
- abateas.com plugins (`Web backup file/abateas.com/wp-content/plugins/`): elementor + elementor-pro, forminator, contact-form-7 (no CF7 markup found), wp-job-openings, google-site-kit, auxin-elements/auxin-portfolio, happy-elementor-addons, kadence-blocks, premium-addons-for-elementor, chained-selects-for-elementor-forms, **bse-stock-ticker** (fits the BSE-listed issuer), Cloudflare Insights beacon.

## 6. Mentegoz author fingerprint

- abateas.com `<meta name="author" content="ashique@mentegoz.in">` + author archive `/author/ashiquementegoz-in/` ("ashique@mentegoz.in, Author at Abate AS") → the WordPress content is written by the agency Mentegoz (`Web backup file/abateas.com/pages/521-ashiquementegoz-in.html`).
- Image binaries carry the same mark: `<pdf:Author>Talks By Mentegoz</pdf:Author>` in `Web backup file/abateinstitutions.com/abate-admin/uploads/news/6b1aa9a39c7bb_1796909475.webp`; `<pdf:Author>seo mentegoz</pdf:Author>` in `Web backup file/abateas.com/wp-content/uploads/2026/06/indu.jpg` (strings extracted).
- Mentegoz Technologies LLP is a Kozhikode (Kerala) web-design/SEO firm (mentegoz.com / LinkedIn, snippet-only) — same geography as the Abate institutions; no Mentegoz marker found on abatehospital.com HTML. SAIA-side counterpart: **Shone Softech LLP** built/maintains SAIA's web presence (LinkedIn-corroborated; [[17 - People Directory (OSINT)]]) — both brands outsource web ops to Kozhikode-area vendors.

## 7. Web-search corroboration log (2026-12-18, snippet-only where hit)

1. `"bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE"` → 0 results (422 no-results).
2. `"_GPXHd2Qjv-yGg1KmZZW-m9Z7MocgX"` → 0 results (422).
3. `"virtualoffice10636" zoho` → 0 results (422) — org name not indexed anywhere.
4. `"saiaservices" zoho forms.zohopublic.com` → 0 results (422).
5. `saiaedu.co "Doctor of Optometry" SAIA Bahrain admission` → hits (snippets only): saiaedu.co homepage "SAIA EDUCATION — DOCTOR OF OPTOMETRY… MS OPHTHALMOLOGY"; **saiac.ch/doctor-of-optometry** "Doctor of Optometry degree awarded by Swiss American International Academy (SAIA…"; **saiac.ch/bem** "Bachelor in Eye Care Management (BEM)" — identical programme names on both SAIA domains.
6. `mentegoz abate website design Kozhikode` → 429 rate-limited, no data.

## 8. What was NOT captured

- **saiac.ch: zero retrievable** — no HTML in the vault by design (CAPTCHA evidence in `Web backup file/saiac.ch/saiac.ch-captcha-evidence.txt`; only research MD notes). Every saiac.ch fact above (programme names, SAIA branding) is a **search-engine snippet**, not a fetch.
- **User-reported (first-person, 2026-12-18, recorded as such):** while inspecting https://saiac.ch/doctor-of-optometry in browser devtools, the vault owner saw the string "virtual office" in the page code and reports the Apply Now form looks the same as Abate institutions' apply forms. Technical corroboration is pending because saiac.ch is CAPTCHA-gated from this sandbox; note the Abate org slug is exactly "virtualoffice10636" (§2). Neither string could be confirmed or refuted by fetch, and saiaedu.co contains no such string (§4).
- Zoho org *account-level* metadata (owner e-mail, display name, region) is never in HTML — it would need a live chat session or Zoho-side records.
- Live re-checks of abateinstitutions.com / abatehospital.com were not run this session; all Abate facts here are from the static backups (exact frozen versions, e.g. jQuery 3.6.1 vs 3.7.1, are a strength of static capture).

## Connections — detective pass

- [[19 - Forms Widgets and Tracker Fingerprints]] — the machine-extracted sibling Note 19 carrying the widgetcode table, GA/FB pixel IDs and the same nine-form inventory
- [[01 - Same Operator - Cross-Domain Evidence]] — built on this note's table (E1–E5, E14–E17), incl. the user-reported "virtual office" string on saiac.ch matching Abate's org `virtualoffice10636`
- [[18 - Registration and Legal Entities Map]] — CR 143046-1 (Office 235, Building 479, Road 329, Block 302, Manama), saiaedu.co's GoDaddy NS row, Shone Softech LLP AAC-0797
- [[17 - People Directory (OSINT)]] — the Shone Softech partner network (Samsudeen + Asharaf) and the Kozhikode vendor cluster behind the `ashique@mentegoz.in` fingerprint
- [[06 - The Middlemen - Shone and Mentegoz]] — §3 details the 27-file mentegoz count, the 521 author archive and the "zero Mentegoz markers" negative this note repeats
- [[08 - Methodology - How We Found It]] — scripts/js_analysis.py → work/js_analysis.json is the pipeline these counts come from
- [[10 - Infrastructure and Domain Fingerprints]] — merges this note with RDAP/DNS probes: GTM TSZKLC92, the jQuery 3.6.1 vs 3.7.1 build drift, the tracker-inventory table
- [[07 - Cross Mentions and Public Endorsements]] — the same sweep counted `virtualoffice10636` ×96 in 81 files and found zero Mentegoz markers on abatehospital.com
- [[SAIA 08 - SAIA and ABATE Connection]] — the `saiaservices` org slug matches SAIA Educational Support Services W.L.L (CR 143046-1), the ~45% associate of BSE-listed Abate AS
- [[SAIA 07 - Linked Domains and Partners]] — saiaedu.co DNS: www CNAME zhs.zohosites.com, AWS Global Accelerator IPs, no MX record, and zero outbound links to saiac.ch
- [[05 - OD Degree - Who Actually Awards It]] — the $14,000 OD examination collects through this note's iframe `forms.zohopublic.com/saiaservices/form/DoctorofOptometry/formperma/bFmDNQEwqPsc2ZgEL3nO3xWSDjvGNh1dE…`
- [[PDF-A-06 - 5-Why-the-Same-Forms-The-Zoho-Nexus-in-Detai]] — §5.1 places saiac.ch `od-apply`/`apply-now` under `virtualoffice10636`, the researcher-side counterpart of §8's user report
- [[PDF-A-15 - 4-Why-does-one-Zoho-Forms-account-virtualoff]] — cross-check table rows for the SalesIQ widgetcode prefixes and the two Forms orgs
- [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] — §3.1 row "Second SAIA front (saiaedu.co), same OD/BEM copy & fees" and §3.7 the Zoho accounts/key-people map
- [[20 - Web Backup Rendering Audit]] — quantifies the 122/146/180-page capture set this note analysed, incl. the missing-asset counts per site
