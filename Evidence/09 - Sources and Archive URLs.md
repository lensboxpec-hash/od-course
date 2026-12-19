---
title: "Sources and Archive URLs Harvested From the Research PDFs"
tags: [evidence, sources, urls, archive]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# 09 — Sources and Archive URLs (from the PDFs)

Every URL that appears in full in the two uploaded research PDFs, deduplicated. The researcher's environment had Internet Archive access, so archive URLs here are the only wayback evidence available to this vault — this sandbox cannot reach archive.org (verified 2026-12-18).

## Domains referenced

| Domain | URLs | Found in |
| --- | --- | --- |
| abateas.com | 2 | PDF-r |
| abateinstitutions.com | 2 | PDF-r |
| api.certspotter.com | 1 | PDF-r |
| dns.google | 1 | PDF-r |
| economictimes.indiatimes.com | 1 | PDF-r |
| forms.zohopublic.com | 1 | PDF-r |
| help.ch | 5 | PDF-r |
| rdap.org | 1 | PDF-r |
| saiac.ch | 9 | PDF-r |
| web.archive.org | 1 | PDF-r |
| www.saiaedu.co | 1 | PDF-r |
| www.zaubacorp.com | 1 | PDF-r |

## Internet Archive / Wayback URLs

- http://web.archive.org/cdx/search/cdx?

## Full URL list

- `http://web.archive.org/cdx/search/cdx?` (PDF-A (technical dossier))
- `https://abateas.com/abate-group-of-institutions-annual-convocation-2026/` (PDF-A (technical dossier))
- `https://abateas.com/wp-json/wp/v2/posts/4074` (PDF-A (technical dossier))
- `https://abateinstitutions.com/images/doctor-of-optometry-course-brochure-2026.pdf` (PDF-A (technical dossier))
- `https://abateinstitutions.com/news-events/over-200-graduates-receive-` (PDF-A (technical dossier))
- `https://api.certspotter.com/v1/issuances?` (PDF-A (technical dossier))
- `https://dns.google/resolve?name=saiac.ch&type=TXT` (PDF-A (technical dossier))
- `https://economictimes.indiatimes.com/company/shone-import-and-exports-private-` (PDF-A (technical dossier))
- `https://forms.zohopublic.com/<account` (PDF-A (technical dossier))
- `https://help.ch/firma/CHE-112.235.852/cofidest-sa-geneve` (PDF-A (technical dossier))
- `https://help.ch/firma/CHE-203.529.203/swiss-education-council-f-gataby-` (PDF-A (technical dossier))
- `https://help.ch/firma/CHE-203.529.203/swiss-education-council-f-gataby-villars-sur-` (PDF-A (technical dossier))
- `https://help.ch/firma/CHE-395.785.140/swiss-american-international-` (PDF-A (technical dossier))
- `https://help.ch/firma/CHE-395.785.140/swiss-american-international-academy-f-` (PDF-A (technical dossier))
- `https://rdap.org/domain/saiac.ch` (PDF-A (technical dossier))
- `https://saiac.ch/` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wc/store/products` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wp/v2/media?` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wp/v2/pages/7443` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wp/v2/pages/7654` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wp/v2/pages/8072` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wp/v2/pages?` (PDF-A (technical dossier))
- `https://saiac.ch/wp-json/wp/v2/users?per_page=100` (PDF-A (technical dossier))
- `https://www.saiaedu.co/doctor-of-optometry` (PDF-A (technical dossier))
- `https://www.zaubacorp.com/SALAMATH-IMPORT-AND-EXPORTS-PRIVATE-LIMITED-` (PDF-A (technical dossier))

## Connections — detective pass

- [[PDF-A-34 - 14-Evidence-Index-Primary-URLs]] — the dossier's own evidence-index chunk, the source these harvested URLs were deduplicated from
- [[PDF-A-21 - 10-Why-is-SAIA-s-sole-WP-author-mohammed-shi]] — what the `saiac.ch/wp-json/wp/v2/users?per_page=100` probe returned: sole WP author mohammed shibili (user id 14)
- [[PDF-A-27 - 16-Why-has-the-exam-results-pipeline-never-w]] — what wp-json pages 7443/7654/8072 revealed: page 8072's `checkResult()` still points at `YOUR_GOOGLE_SCRIPT_DEPLOYMENT_URL`
- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — the stack the wp-json probes exposed (WP 5.6 / Eduma 3.5.2) and the home-text match to the 2022-02-09 Wayback snapshot (difflib 1.0)
- [[06 - The Middlemen - Shone and Mentegoz]] — the economictimes Shone Import & Exports URL and the zaubacorp SALAMATH URL document the Shone → Salamath rename
- [[03 - The Address That Does Not Exist]] — the `help.ch/firma/CHE-112.235.852/cofidest-sa-geneve` URL identifies the fiduciary behind rue de l'Athénée 24
- [[04 - Self Accreditation - The Council That Owns Itself]] — the two `help.ch` CHE-203.529.203 URLs locate "Swiss Education Council - F. Gataby" at Villars-sur-Glâne
- [[02 - Founder Location and Identity]] — the `help.ch` CHE-395.785.140 SAIA URLs and the `dns.google/resolve?name=saiac.ch&type=TXT` probe
- [[05 - OD Degree - Who Actually Awards It]] — `www.saiaedu.co/doctor-of-optometry` is the page carrying the $14,000 fee and the `saiaservices` Zoho form
- [[SAIA 07 - Linked Domains and Partners]] — this vault's live fetches of the same saiaedu.co URLs: 13-URL sitemap, lastmod 2026-11-28, Zoho Sites template
- [[07 - Cross Mentions and Public Endorsements]] — the `abateas.com/abate-group-of-institutions-annual-convocation-2026/` URL carries the Gataby keynote sentence on backup pages 405/497/521
- [[SAIA 08 - SAIA and ABATE Connection]] — the over-200-graduates convocation URLs (abateinstitutions.com + abateas.com) are the 11-12 May 2026 keynote/OD-degree event
- [[10 - Infrastructure and Domain Fingerprints]] — `rdap.org/domain/saiac.ch`, certspotter (4 issuances for saiac.ch, 0 for examresults.app) and the dns.google resolve feed its hostname map
- [[PDF-A-30 - 19-Why-does-the-Shone-form-return-404-while]] — why the `forms.zohopublic.com/<account` URL from saiac.ch pages 7443/7831 now 404s while partner page 7753 stays live
- [[08 - Methodology - How We Found It]] — our pipeline re-ran the reachable subset of these URLs live on 2026-12-18
- [[Evidence Master]] — the folder index that frames this harvest