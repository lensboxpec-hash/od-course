---
title: Registration and Legal Entities Map — SAIA + ABATE
tags:
  - osint
  - registration
  - entities
  - saia
  - abate
created: 2026-12-18
updated: 2026-12-18
---

# 18 — Registration and Legal Entities Map

← Back to [[Search Info Master]] · Related: [[SAIA Search Info Master]]

> [!info] Scope — where every related legal entity is registered, with registry IDs, plus ownership edges. Verified 2026-12-18 via z-ai web search (11 queries), RDAP (nic.ch / Verisign), dig, and WebFetch. saiac.ch was never fetched (CAPTCHA-blocked per project rule); Swiss UID data reused from the earlier page-verified session.

## 1. Swiss entities (Geneva, proprietorships of F. Gataby)

| Registered name | Legal form | Registry / ID | Status | Registered address | Evidence |
|---|---|---|---|---|---|
| Swiss American International Academy, F. Gataby | Sole proprietorship (raison individuelle) | Swiss UID **CHE-395.785.140**; commercial register CH-660.3.297.014-9; **no VAT number** | Active | c/o Cofidest SA, rue de l'Athénée 24, 1206 Genève | uid.admin.ch (page-verified earlier in project) |
| Ecole Hôtelière Helvétique F. Gataby | Sole proprietorship | UID **CHE-315.025.246** | Active; entered as "nouvelle entreprise individuelle" | rue Marignac 6, 1206 Genève (est. 2016) | moneyhouse.ch/fr/company/ecole-hoteliere-helvetique-f-gataby-18751208241; graph.swiss/fr/companies/ecole-hoteliere-helvetique-f-gataby/1593326 |
| Lincoln School of Management, Gataby | Sole proprietorship | UID **CHE-156.700.742** | Active | Geneva (est. 2021) | yellowpages.swiss/company/CHE-156.700.742/lincoln-school-of-management-gataby-geneve |
| Cofidest SA | SA (Aktiengesellschaft), fiduciary — hosts several firms at its address | UID **CHE-112.235.852** | Active; capital CHF 100,000; entered 2016 | rue de l'Athénée 24, 1206 Genève | help.ch/firma/CHE-112.235.852/cofidest-sa-geneve; swiss-companies.ch (FOSC 13.07.2016, p. 2951187) |

## 2. Bahrain entities

| Registered name | Legal form | Registry / ID | Status | Registered address | Evidence |
|---|---|---|---|---|---|
| SAIA Educational Support Services W.L.L | W.L.L. (limited liability) | **CR 143046-1** (Bahrain Sijilat; -1 = branch no.) | Listed as associate of Abate AS in FY26 report | Office 235, Building 479, Road 329, Block 302, Manama | self-reported on saiaedu.co/about-us (fetched 2026-12-18); BSE FY26 Director's Report via ifinltd.in + saaketa.com. NOT verified against official Sijilat this session (open.cr timed out) |
| Sky International Trading WLL | W.L.L. | CR number **not found in search results** | Subsidiary of Abate AS; "largest contributor" — revenue ₹1,234.50M FY26 | Bahrain (city not disclosed) | FY26 Director's Report (ifinltd.in/corporateinfo/directors-report/abate-as-industries-ltd/7029); trendlyne.com/equity/about/3655/TRIJAL |
| State Bank of India OBU Bahrain | Offshore Banking Unit (bank, not a group entity) | n/a | Operational relationship: fee payments for saiaedu.co | Manama | project context (fee flow); no new registry data |

## 3. Indian entities

| Registered name | Legal form | Registry / ID | Status | Registered address | Evidence |
|---|---|---|---|---|---|
| Abate AS Industries Limited (f/k/a **Trijal Industries Limited**, inc. 26 Jun 1991; renamed with new certificate **22 Oct 2021**) | Public listed company, "Hospitals & Medical Services" | MCA CIN **L65990TZ1991PLC029162** (L = listed, TZ = Tamil Nadu, ROC Coimbatore); **BSE scrip 531658**; ISIN **INE454E01013** | Active | SF No. 348/1, Ettimadai Village, KG Chavady, Coimbatore, Tamil Nadu 641105 | zaubacorp.com/ABATE-AS-INDUSTRIES-LIMITED-L65990TZ1991PLC029162; bseindia.com corp-information page; abateas.com/wp-content/uploads/2026/02/2021-22-1.pdf |
| Shone Softech LLP | LLP | LLPIN **AAC-0797** (ROC Ernakulam) | Related party of Abate AS | Kozhikode, Kerala (partial addr "10/1176, Thekkekkootu…") | zaubacorp snippets (ELKOR BUILDERS LLP page and other zaubacorp company pages) |
| South Bazar Opticals and Vision Centre Kannur LLP | LLP | LLPIN **AAC-0886** | Related party; ICICIDirect lists "South Bazar Opticals and Vision Centre" as **Promoter**; appears as partner (2014-02) in Kerala eye-care cos incl. Al Salama Eye Hospital Ltd | Kannur, Kerala 670002 | zaubacorp.com/ABATE-AS-INDUSTRIES-LIMITED page; icicidirect.com/stocks/abate-as-industries-ltd-share-price; zaubacorp AL-SALAMA-EYE-HOSPITAL-LIMITED-U85110KL2001PLC015029 |
| Salamath Import & Exports Private Limited | Private Ltd (subsidiary) | CIN **not found in search results** | Abate AS subsidiary; revenue ₹60.38M FY26 | India | FY26 Director's Report (ifinltd.in, saaketa.com) |
| Prudential Management Services Private Limited | Private Ltd (subsidiary) | CIN **not found in search results** | Abate AS subsidiary; revenue ₹309.50M FY26 | India | FY26 Director's Report (ifinltd.in, saaketa.com) |
| Abate Eye Hospital, Perinthalmanna | Operating brand / institution — **its own trust/society/company registration not found in search results** | — | Kerala eye-care institution; appears tied to Al Salama Eye Hospital Limited (CIN U85110KL2001PLC015029, Kerala, 2001), where Abate AS holds an Additional Director seat per zaubacorp | Perinthalmanna, Malappuram, Kerala | abatehospital.com; zaubacorp AL-SALAMA + ASSALAMA-INSTITUTE-OF-OPHTHALMOLOGYCALICUT-LIMITED/U85110KL2010PLC025727 pages |

## 4. Ownership-edge map

```text
F. Gataby (individual, Geneva)
├─ owns/operates (proprietor — no shareholding possible)
│   ├─ Swiss American International Academy (CHE-395.785.140, 1206 Genève, c/o Cofidest SA)
│   ├─ Ecole Hôtelière Helvétique (CHE-315.025.246, rue Marignac 6, 2016)
│   └─ Lincoln School of Management (CHE-156.700.742, 2021)
│   [all registered at/through Cofidest SA, CHE-112.235.852 — fiduciary domicile provider]
│
Abate AS Industries Ltd (BSE 531658, Coimbatore — promoter group holds 32.42%, project-context figure)
├─ SUBSIDIARY  Sky International Trading WLL (Bahrain) — 70% per earlier project filings; FY26 Director's Report lists subsidiary without %
├─ SUBSIDIARY  Salamath Import & Exports Pvt Ltd (India) — % not disclosed
├─ SUBSIDIARY  Prudential Management Services Pvt Ltd (India) — % not disclosed
├─ ASSOCIATE   SAIA Educational Support Services WLL (Bahrain, CR 143046-1) — 45% per earlier project filings; listed as sole associate FY26
│              acquired via share swap: EGM 5 Feb 2025 → 73,787,128 (7,37,87,128) shares of ₹10 allotted 25 Feb 2025, non-cash
│   └─ cross-border question: formal equity link between Geneva SAIA (proprietorship) and Bahrain WLL not documented
└─ RELATED     Shone Softech LLP (AAC-0797, Kozhikode) · South Bazar Opticals & Vision Centre Kannur LLP (AAC-0886, promoter network)
```

## 5. Domains table

| Domain | Registry / RDAP | Registrar | Registered | Expires | Hosting / NS (dig 2026-12-18) |
|---|---|---|---|---|---|
| saiac.ch | NIC.ch RDAP (rdap.nic.ch) — status active | GoDaddy.com LLC (Tempe AZ) | **2018-04-30** | n/a (.ch renews annually) | SiteGround ns1/ns2.siteground.net; per project context on Google Cloud 35.213.184.30. Site itself never fetched (CAPTCHA) |
| saiaedu.co | .co — rdap.org returns "No RDAP service available"; registrar **not confirmed via RDAP** | (GoDaddy ecosystem implied by NS, unconfirmed) | not found | not found | GoDaddy NS ns37/ns38.domaincontrol.com; site on Zoho Sites (project context) |
| abateinstitutions.com | Verisign RDAP; client delete/renew/transfer/update prohibited | GoDaddy.com, LLC | **2023-05-26** | 2027-05-26 | ns1/ns2.dns-parking.com (Hostinger DNS parking) |
| abatehospital.com | Verisign RDAP; client delete/renew/transfer/update prohibited | GoDaddy.com, LLC | **2023-05-26** | 2027-05-26 | ns1/ns2.dns-parking.com (Hostinger DNS parking) |
| abateas.com | Verisign RDAP; client delete/renew/transfer/update prohibited | GoDaddy.com, LLC | **2021-06-25** | 2027-06-25 | pranab/saanvi.ns.cloudflare.com (Cloudflare) |

## 6. Conflicts and open questions

1. **Share-swap date**: FY26 Director's Reports (two independent copies) state EGM **5 Feb 2025**, allotment **25 Feb 2025** — resolves the earlier "2026" claim in favor of Feb 2025 (FY26 = financial year 2025-26, likely the source of the misreading).
2. **BSE listing date**: official BSE corp-info page says **08-05-1996** (original Trijal listing); ICICIDirect says "listed on BSE 21 Oct 2021" (renaming/relisting event). Both kept; 1996 is the registry listing date.
3. **Trijal predecessor CIN**: falconebiz lists previous CIN "L65990MH1991PLC062238" (MH = Maharashtra) vs current L65990TZ1991PLC029162 (TZ = Tamil Nadu). AGM 30 Sep 2021 approved a registered-office shift — old-CIN row is likely a data error or pre-shift record; unconfirmed.
4. **Geneva SAIA ↔ Bahrain WLL equity link**: a Geneva sole proprietorship cannot hold shares as such; the 45% stake in Abate AS is held by the Bahrain WLL. How profits flow back to Gataby is undocumented — open.
5. **Percentages 45% (SAIA associate) and 70% (Sky)** come from earlier project filings; the FY26 Director's Report lists roles but not %. Promoter 32.42% likewise not re-verified this session.
6. **Bahrain CR 143046-1** rests on self-report (saiaedu.co/about-us) + earlier project context; open.cr timed out and Sijilat portal was not accessible — registry verification still pending.
7. **Not found in search results**: Sky WLL CR number; Salamath & Prudential CINs; Abate Eye Hospital's own registration (trust/society); saiaedu.co registration date/registrar.

## Connections — detective pass

- [[17 - People Directory (OSINT)]] — the people behind these entities: Samsudeen DIN 01812828 (Trijal chairman ~2021), Swadique DIN 02933064 (Al Salama director since 10 Sep 2023), promoter holding 32.42%, Shahid Nihal (Sky International Business Head)
- [[SAIA 08 - SAIA and ABATE Connection]] — the associate timeline for CR 143046-1: BSE filing 1 Apr 2024, share swap executed 25 Feb 2025 (vs 2026 conflict), 45% per StockScans
- [[01 - Same Operator - Cross-Domain Evidence]] — E6/E16: the same CR 143046-1 self-published on saiaedu.co/contact (Office 235, Building 479, Road 329, Block 302, Manama, tel 0097337733916)
- [[03 - The Address That Does Not Exist]] — the rue de l'Athénée 24 c/o Cofidest SA address history of CHE-395.785.140 (FOSC 08.12.2014 → 20.06.2016): never a self-held address
- [[04 - Self Accreditation - The Council That Owns Itself]] — a fifth Gataby proprietorship not in the Swiss table here: Swiss Education Council - F. Gataby, CHE-203.529.203 (registered 30.07.2025, Villars-sur-Glâne, c/o Edgar Cotting)
- [[05 - OD Degree - Who Actually Awards It]] — where the money lands: SAIA Educational Support Services W.L.L account 02701857920001, State Bank of India OBU Bahrain, SWIFT SBINBHBMFCB collects the $14,000 OD examination fee
- [[10 - Infrastructure and Domain Fingerprints]] — the same domains table plus the honest negative: no shared hosting/IP/NS between saiac.ch (SiteGround, 35.213.184.30) and abateinstitutions.com (Hostinger)
- [[DOMAIN-SETUP]] — independent RDAP pass over the three Abate domains: GoDaddy with client delete/renew/transfer locks, dns-parking.com (Hostinger) NS on both 2023-05-26 registrations, Cloudflare on abateas.com
- [[SAIA 07 - Linked Domains and Partners]] — saiaedu.co DNS detail missing from §5: www CNAME zhs.zohosites.com → 136.143.189.12 (Zoho Sites), AWS Global Accelerator A records, no MX record
- [[08 - Methodology - How We Found It]] — the registry sweep behind this note: uid.admin.ch UIDs, open.cr timeout, CIN L65990TZ1991PLC029162, LLPIN AAC-0797, the 73,787,128-share swap
- [[09 - Sources and Archive URLs]] — preserves the RDAP/dig endpoints used here as researcher-PDF URLs (rdap.org/domain/saiac.ch, dns.google TXT)
- [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] — §3.1–3.6 entity map: FOSC record for CHE-395.785.140 (Meyrin → Marignac 9 → Athénée 24), Shone Import & Exports CIN U51900KL2010PTC025488 (now Salamath), saiaedu.co "same OD/BEM copy & fees"
- [[PDF-A-07 - 6-Domain-Infrastructure-Familiarity]] — §6.3 source of the honest negative: saiac.ch (SiteGround) and abateinstitutions.com (Hostinger) share no hosting, IP, analytics or nameservers
- [[PDF-A-22 - 11-Why-does-a-second-front-in-Manama-CR-1430]] — the researcher's open question on this table's Bahrain row: a Manama front, CR 143046-1, with no people named
- [[PDF-C-08 - CHAPTER-VI-FOLLOW-THE-MONEY]] — fee trail $9,000 → $14,000 (Mar 2020, +55.6%) into SBI Bahrain OBU (SBINBHBMFCB); Sky International Trading WLL revenue ₹1,234.50M FY26; SAIA W.L.L at 45%
- [[00 - START HERE - The Case in Ten Points]] — saiaedu.co/SAIA W.L.L mirrors the Swiss copy and fees and since Feb 2025 is the vehicle for SAIA's ~45% of BSE-listed Abate AS Industries
- [[11 - Riseable Questions - Connected Dots]] — row 24 points at §2/§6 here: Bahrain filings never state Sky's 70% and Sijilat extracts are pending
