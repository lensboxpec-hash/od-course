---
title: SAIA Third Party Profiles and Reputation
tags:
  - saia
  - directory
  - reputation
  - zoominfo
created: 2026-12-18
updated: 2026-12-18
---

# SAIA 05 — Third Party Profiles and Reputation

← Back to [[SAIA Search Info Master]]

> Research note: as of 2026-12-18. Kompass, ZoomInfo, Moneyhouse, business-monitor.ch, ranq.ch, ScamAdviser and Quora all block robot/DC access (HTTP 403/405 or Cloudflare challenge), so their content is quoted from search-index snippets and marked "(snippet via …)". The official Swiss UID register (uid.admin.ch) and Zefix were attempted directly — outcome noted below. Nothing here is taken from saiac.ch itself.

## Profiles at a Glance

| Source | URL | What it says (exact snippet) | Access |
| --- | --- | --- | --- |
| UID register (official, CH gov) | https://www.uid.admin.ch/Detail.aspx?uid_id=CHE-395.785.140 | "Swiss American International Academy, F. Gataby"; "0101 - Einzelunternehmen"; "Aktiv"; c/o "Cofidest SA", "rue de l'Athénée 24", "1206 Genève"; canton GE; register ref "CH-660.3.297.014-9"; "Letzte Prüfung 24.09.2026"; no VAT data listed | PAGE-VERIFIED |
| ZoomInfo | https://www.zoominfo.com/c/saiacch/1332825035 | "saiac.ch has 11-50 employees"; "saiac.ch is in the industry of: Colleges & Universities, Training, Education" | snippet; direct fetch 405 / Cloudflare |
| Kompass | https://bg.kompass.com/en/c/swiss-american-international-academy-f-gataby/ch429925 | "Swiss American International Academy, F. Gataby (Universities, Genève). Service • Rue de l'Athénée 24- c/o Cofidest SA - 1206 Genève- Switzerland. • Founded in 2014" | snippet; direct fetch 403 + geo-block page |
| Kompass (LU mirror) | https://lu.kompass.com/fr/c/swiss-american-international-academy-f-gataby/ch429925 | "(Universités et établissements d'enseignement supérieur, Genève). Service • … Fondé en …" (year cut off in snippet) | snippet; direct fetch 405 |
| Moneyhouse | https://www.moneyhouse.ch/fr/company/swiss-american-international-academy-f-11563214641 | "Swiss American International Academy, F. Gataby, à Meyrin, CHE-395.785.140 (FOSC du 08.12.2014, p. 0/1865415). Nouveau siège: Genève, rue Marignac 9, c/o …"; DE version: "Handelsregister-Nr.: CH-660.3.297.014-9 · Rechtsform: Einzelfirma · Branche: Betreiben von sonstigen Schulen auf…" | snippet; direct fetch 403 |
| business-monitor.ch | https://business-monitor.ch/de/companies/577945-swiss-american-international-academy-f-gataby/contacts | "c/o Cofidest SA rue de l'Athénée 24 1206 Genève. Sprachen. Englisch, Französisch"; structure page: "CHE-395.785.140 / Entreprise individuelle. Statut: active. Adresse. rue de l'Athénée 24, 1206 Genève" | snippet; direct fetch 403 / Cloudflare |
| ranQ (ranq.ch) | https://ranq.ch/unternehmen/swiss-american-international-academy-f-gataby | "Reputation42 % GewichtDetails…—/ 100. Swiss American International Academy, F. Gataby erreicht im Bereich Reputation des ranQ…" | snippet; direct fetch 403 / Cloudflare |
| ranQ sector pages | https://ranq.ch/de/branchen/hochschulen-universitaeten/genf | "Swiss American International Academy, F. Gataby. Seit 2014 · 1–10 MA. Hochschule. Noch kein Wert"; FR: "Depuis 2014 · 1–10 collab"; also listed under Berufsschule/École professionnelle | snippet |
| Facebook | https://www.facebook.com/saiac.ch | "Swiss American International Academy. College & university. Follow. Not yet rated (0 reviews)." | snippet |
| Lixt register mirror | https://www.lixt.ch/fr/registre-du-commerce/bts-sarl-1310592 | SAIA appears in "companies at the same address" lists alongside BTS Sàrl, Global Capital Network SA, MioLanza Suisse Sàrl, Heliopolis Diffusion Sàrl, Swiss School Consulting Sàrl (en liquidation), Swissbain Sàrl (en liquidation) | snippet; direct fetch 403 |
| Quora | https://www.quora.com/Is-O-D-Doctor-of-Optometry-from-Swiss-American-International-Academy-SAIA-Geneva-Switzerland-recognized-by-the-Government-of-Switzerland | Question exists, quoted exactly: "Is O.D. (Doctor of Optometry) from Swiss American International Academy (SAIA), Geneva, Switzerland recognized by the Government of Switzerland?" — answers not readable (sign-in wall: "Quora is only available to signed-in members on your current network") | page-verified question; answers unreadable |

## Swiss Register Facts (strongest evidence)

- FACT (page-verified, uid.admin.ch, official UID register, viewed 2026-12-18): the entity registered at CHE-395.785.140 is named **"Swiss American International Academy, F. Gataby"**, legal form **0101 Einzelunternehmen (sole proprietorship / entreprise individuelle)**, status **Active**, seat **c/o Cofidest SA, rue de l'Athénée 24, 1206 Genève, canton GE**, commercial register number **CH-660.3.297.014-9**, last verification 24.09.2026, **no VAT registration listed**. Source: https://www.uid.admin.ch/Detail.aspx?uid_id=CHE-395.785.140
- FACT (snippet via Moneyhouse): first register publication **FOSC du 08.12.2014 (p. 0/1865415)** shows the firm "à **Meyrin**" — i.e., first registered 2014 in Meyrin; a later move shows "Nouveau siège: Genève, rue Marignac 9, c/o …"; current seat is rue de l'Athénée 24 (UID register, 2026). The ", F. Gataby" suffix is the standard Swiss register convention for a sole proprietorship, appending the owner's name. https://www.moneyhouse.ch/fr/company/swiss-american-international-academy-f-11563214641
- Zefix direct check FAILED: the Zefix search app (https://www.zefix.ch/en/search/app/firms?name=Swiss%20American%20International%20Academy) renders only a "browser not supported" error page to the fetcher, and the headless browser was WAF-blocked ("Web Page Blocked", attack ID 20000051). Zefix itself returned **no readable results either way** — not evidence of absence, since the UID register and Geneva register mirrors (below) confirm the entry exists.
- Geneva cantonal register extracts (app2.ge.ch snippets) show several unrelated companies domiciled at the **same address "c/o Cofidest SA, rue de l'Athénée 24"** (Young Empire Sàrl CHE-346.517.226; Global Capital Network SA CHE-378.543.392; BTS Sàrl CHE-372.204.394), and French company SPINERGY's bylaws (pappers.fr PDF) also state a seat "c/o Cofidest SA, 1206 Genève" — i.e., Cofidest SA acts as a shared domicile/fiduciary address serving many companies. Cofidest SA itself: **CHE-112.235.852**, "Nouvelle adresse: rue de l'Athénée 24, 1206 Genève" per FOSC 134/2016 of 13.07.2016 (snippet via https://www.moneyhouse.ch/fr/company/cofidest-sa-14092609731).

## Kompass Profile Detail

- FACT (snippet via https://bg.kompass.com/en/c/swiss-american-international-academy-f-gataby/ch429925): listing CH429925, name "Swiss American International Academy, F. Gataby", category "Universities, Genève" (FR mirror: "Universités et établissements d'enseignement supérieur"), listing type "Service", address "Rue de l'Athénée 24- c/o Cofidest SA - 1206 Genève- Switzerland", **"Founded in 2014"** — this fills the founding year that was cut off in earlier snippets.
- NOT FOUND on the accessible part of the Kompass listing: legal form, employee range, revenue, phone, email, executives. Direct fetch blocked (HTTP 403; headless browser hit a Kompass geo/bot block page telling the visitor to contact "support.bip@kompass.com").

## ZoomInfo Profile Detail

- FACT (snippet via https://www.zoominfo.com/c/saiacch/1332825035): profile for domain **saiac.ch**; "saiac.ch has **11-50 employees**"; "saiac.ch is in the industry of: **Colleges & Universities, Training, Education**". The profile title is "saiac.ch - Overview, News & Similar companies".
- NOT FOUND (page blocked, HTTP 405 / Cloudflare in browser): revenue estimate, traffic, contact details, key-people names on ZoomInfo.

## Person: "F. Gataby"

- FACT (register convention + UID register): the owner named in the registered firm name is "F. Gataby" (sole proprietorships carry the owner's surname in the register name).
- FACT (snippet via https://business-monitor.ch/de/p/fauz-gataby-3523676): a business-monitor person page exists for **"Fauz Gataby, Dubai, ARE"** (ARE = United Arab Emirates), and the snippet links that person page to "Swiss American International Academy, F. Gataby … GE - 1206 Genève Micro" under "Öffentliche Verwaltung und Bildungswesen" (public administration & education). No other independent source for a full name was found in any search — beyond this directory listing, "Fauz" is unconfirmed. Directory listings only; no further speculation.
- Search for the exact phrase "Fauz Gataby" across the web returned only unrelated results (eBay hats etc.) — the name has essentially no public web footprint outside that business-monitor page.

## Reputation and Reviews

- **No independent customer/student reviews were found anywhere.** Searches across Reddit, Trustpilot, Glassdoor, Indeed and Quora answers returned no review content for SAIA / saiac.ch. Not-found is a real finding: the org has no visible third-party review base.
- Facebook page (snippet via https://www.facebook.com/saiac.ch): **"Not yet rated (0 reviews)"** — zero Facebook reviews despite the page being active (see SAIA 04).
- ranQ reputation metric (snippet via https://ranq.ch/unternehmen/swiss-american-international-academy-f-gataby): shows a computed "Reputation **42 %**" weight with "—/ 100" score, and sector pages state "Noch kein Wert / Pas encore de note" ("no rating yet") with the explanation "Es fehlen Bewertungen aus einer verbundenen Quelle" (reviews from a connected source are missing) — i.e., an algorithmic placeholder score, **not** user reviews.
- ScamAdviser: no saiac.ch report could be opened (https://www.scamadviser.com/check-website/saiac-ch = Cloudflare challenge loop in browser; HTTP 403 to WebFetch). Searches for "saiac.ch scam/legit/fake" returned only unrelated similar-sounding sites (saiyansc.com, saiace.com, satyc.com, scaian etc.). **Not found**: any dedicated scam/legit report for saiac.ch — neither a warning nor a clean bill.
- Quora (page-verified question, answers inaccessible): the question explicitly asks whether SAIA's O.D. is **"recognized by the Government of Switzerland"** — see Profiles table. No answer text was retrievable without sign-in; the mere existence of the question shows recognition is being questioned publicly, but no third-party verdict on it was found.
- Employee-size discrepancy worth noting: ZoomInfo says **11-50 employees** (snippet) while register-based ranQ says **1-10** (snippet) for the same entity — ZoomInfo's larger figure likely reflects the website/school brand rather than the registered sole proprietorship. Both are third-party estimates, not verified headcounts.

## Open Questions

1. Full first name of the owner: "F. Gataby" (register) vs "Fauz Gataby, Dubai" (business-monitor snippet) — needs the Geneva register extract (SHAB/FOSC) to confirm.
2. Exact wording of the FOSC 08.12.2014 founding entry (purpose text, NOGA code "Betreiben von sonstigen Schulen" truncated) — SHAB page not retrievable.
3. ZoomInfo revenue/traffic and Kompass founding-year page confirmation — both sites bot-blocked.
4. Content of the Quora answers on O.D. recognition — sign-in-walled.
5. Whether SAIA has any Swiss federal/cantonal higher-education recognition: no third-party source found that says it does; the register shows only a sole proprietorship in the "schools" sector, not a licensed institution — but absence of evidence in this search is not proof.

## Connections — detective pass

- [[SAIA 01 - Overview and About]] — same registry core sourced snippet-level there: CHE-395.785.140, CH-660.3.297.014-9, FOSC 08.12.2014 Meyrin, c/o Cofidest SA seat, Kompass founding 2014.
- [[03 - The Address That Does Not Exist]] — this note's same-address companies (Young Empire Sàrl, Global Capital Network SA, BTS Sàrl) are the shared-mailbox evidence; Cofidest SA CHE-112.235.852.
- [[02 - Founder Location and Identity]] — the business-monitor person page "Fauz Gataby, Dubai, ARE" and the "d'Aarwangen, à Dubai" registry convention on every venture.
- [[04 - Self Accreditation - The Council That Owns Itself]] — the §5 gap-list rows reuse SAIA 05's swissuniversities/SERI absence findings for CHE-395.785.140.
- [[SAIA 09 - People Directory]] — ventures map carries the same pappers.ch/graph.swiss/aili.ch registry snippets for all four proprietorships.
- [[18 - Registration and Legal Entities Map]] — the same Swiss table: SAIA CHE-395.785.140, EHH CHE-315.025.246 (rue Marignac 6), Lincoln CHE-156.700.742, Cofidest CHE-112.235.852.
- [[00 - START HERE - The Case in Ten Points]] — point 3 "The Geneva address is a fiduciary mailbox" rests on this note's shared-domicile evidence.
- [[PDF-A-04 - 3-The-Parties-Entity-Map-Registry-Record]] — FOSC record verbatim plus Cofidest SA detail (CHE-112.235.852, +41 22 700 42 12, registered 17.02.2005).
- [[SAIA 06 - Recognition and Credibility]] — the same page-verified Quora question on Swiss-government recognition with answers unreadable.
- [[SAIA 04 - Activity Channels and Social Media]] — the same Facebook "Not yet rated (0 reviews)" and Kompass/ZoomInfo rows (11-50 employees vs ranQ's 1-10).
