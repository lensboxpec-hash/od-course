---
title: "15. Appendix: Reproduction Commands"
source: "SAIA × Abate — OD Programme Deep Fingerprint · Consolidated Report v3.0 (technical PDF, 23 pp)"
type: evidence-chunk
tags: [evidence, pdf, in full, saia, abate]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Evidence Master]]

# PDF-A-35 - 15-Appendix-Reproduction-Commands — 15. Appendix: Reproduction Commands


15. Appendix: Reproduction Commands
Commands below reproduce every key passive lookup recorded in this report:






  # 1. SiteGround PoW cookie (one UA; do not hand-append _I_)
  python3 sgget.py "https://saiac.ch/" site.html jar.txt

  # 2. WordPress REST census & 2018 Al Salama fee page
  curl -s -b jar.txt "https://saiac.ch/wp-json/" | python3 -m json.tool
  curl -s -b jar.txt -D pages_hdr.txt "https://saiac.ch/wp-json/wp/v2/pages?
  per_page=100&page=1" -o pages.json
  for p in 1 2 3; do curl -s -b jar.txt "https://saiac.ch/wp-json/wp/v2/media?
  per_page=100&page=$p" -o verify/media_$p.json; done
  curl -s -b jar.txt "https://saiac.ch/wp-json/wp/v2/users?per_page=100" -o
  verify/users.json
  curl -s -b jar.txt "https://saiac.ch/wp-json/wc/store/products" -o wcprods.json
  curl -s -b jar.txt "https://saiac.ch/wp-json/wp/v2/pages/8072" -o
  verify/p8072.json
  curl -s -b jar.txt "https://saiac.ch/wp-json/wp/v2/pages/7654" -o pg_7654.json

  # 3. Extract Zoho form accounts across all WP pages
  python3 - <<'EOF'
  import json, re
  d = json.load(open('pages_full.json'))
  for p in d:
      c = p.get('content', {}).get('rendered', '')
      for m in re.finditer(r'zohopublic\.com/([^/]+)/form/([^/]+)', c):
          print(p['id'], p['slug'], '->', m.group(1), m.group(2))
  EOF

  # 4. Swiss commercial register (FOSC mirrors)
  curl -sL "https://help.ch/firma/CHE-395.785.140/swiss-american-international-
  academy-f-gataby-geneve" -o verify/helpch2.html
  curl -sL "https://help.ch/firma/CHE-203.529.203/swiss-education-council-f-gataby-
  villars-sur-glane" -o verify/helpch_sec.html
  curl -sL "https://help.ch/firma/CHE-112.235.852/cofidest-sa-geneve" -o
  verify/helpch_cof.html

  # 5. DNS / RDAP / CT / TLS
  curl -s "https://dns.google/resolve?name=saiac.ch&type=TXT"
  curl -sL "https://rdap.org/domain/saiac.ch" -o verify/rdap_saiac2.json
  curl -s "https://api.certspotter.com/v1/issuances?
  domain=saiac.ch&include_subdomains=true&expand=dns_names" -o verify/cs_all.json
  openssl s_client -connect saiac.ch:443 -servername saiac.ch </dev/null 2>/dev/null
  \
    | openssl x509 -noout -subject -issuer -dates -serial -ext subjectAltName

  # 6. Wayback CDX & 2026 Abate confirmation
  curl -s "http://web.archive.org/cdx/search/cdx?
  url=saiac.ch&matchType=domain&fl=timestamp,original,statuscode,mimetype,length&fil
  ter=statuscode:200&collapse=urlkey&output=text"
  curl -sL "https://abateinstitutions.com/news-events/over-200-graduates-receive-
  degrees-at-abate-group-of-institutions-annual-convocation-2026" -o abate_conv.html
  curl -s "https://abateas.com/wp-json/wp/v2/posts/4074" -o abateas_4074.json

  # 7. Shone / Salamath (MCA aggregators; use browser if Cloudflare 403)
  # https://economictimes.indiatimes.com/company/shone-import-and-exports-private-
  limited/U51900KL2010PTC025488







  # https://www.zaubacorp.com/SALAMATH-IMPORT-AND-EXPORTS-PRIVATE-LIMITED-
  U51900KL2010PTC025488


  Compiled 2026-12-18 from saved server responses. Every numeric claim in this document was re-read from a
  dump or a live registry page before finalising. Formatted for readability while preserving all source grades,
  in full quotes, identifiers, and reproduction commands.







## Cross-check with our live verification (2026-12-18)

The live Swiss UID register (uid.admin.ch, checked 2026-12-18) confirms the PDF's FOSC record: sole proprietorship "Swiss American International Academy, F. Gataby", UID CHE-395.785.140, active, c/o Cofidest SA, rue de l'Athénée 24, 1206 Genève, no VAT. Our registry sweep adds two more Gataby ventures: "Ecole Hôtelière Helvétique F. Gataby" (UID CHE-315.025.246, rue Marignac 6) and "Swiss Education Council - F. Gataby" (CHE-203.529.203, Villars-sur-Glâne, registered 30.07.2025) — see [[Evidence/04 - Self Accreditation - The Council That Owns Itself]].

## Connections — detective pass

- [[PDF-A-34 - 14-Evidence-Index-Primary-URLs]] — every command's output is an artifact or URL indexed there (pages_full.json, helpch2.html, rdap dumps, abateas_4074.json)
- [[PDF-A-08 - 7-Technical-Fingerprint-saiac-ch]] — commands 1–2 reproduce its REST census (pages/users/media, PoW cookie) behind the WP 5.6 findings
- [[10 - Infrastructure and Domain Fingerprints]] — command 5 regenerates its rows: RDAP 2018-04-30, certspotter CT, SiteGround edge 35.213.184.30
- [[08 - Methodology - How We Found It]] — the appendix operationalizes this note's method (PoW-gated fetches, REST census, registry mirrors)
- [[PDF-A-29 - 18-Why-are-2026-OD-BEM-degrees-conferred-at]] — command 6 fetches the 2026 convocation evidence (over-200-graduates URL + abateas posts 4074)
- [[PDF-A-30 - 19-Why-does-the-Shone-form-return-404-while]] — command 3's Zoho-account regex is what surfaces the dead shoneimportexportpvtlimited CourseApplicationForm on pages 7443/7831
- [[09 - Sources and Archive URLs]] — command targets match its source list: help.ch, RDAP, certspotter, Wayback CDX
- [[06 - The Middlemen - Shone and Mentegoz]] — command 7's economictimes/zaubacorp lookups for Shone Import & Exports (U51900KL2010PTC025488, now Salamath)
- [[01 - Same Operator - Cross-Domain Evidence]] — command 3 is the same-operator test: one regex extracting virtualoffice10636/saiaservices accounts across saiac.ch and Abate pages
- [[Web backup file/saiac.ch/Domain Index - saiac.ch]] — certspotter/RDAP/TXT lookups recorded live in the domain index
