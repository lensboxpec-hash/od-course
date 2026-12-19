# DOMAIN-SETUP — Registrar, IP & DNS reference

Research date: **2026-12-18**. Methods: RDAP (`rdap.org`), Google DNS-over-HTTPS (`dns.google/resolve`), GitHub official docs, Porkbun price calculator, corroborating sources (linked below).

---

## 1 · The three Abate domains today (registrar · nameservers · IPs)

All three are registered at **GoDaddy.com, LLC** (RDAP registrar entity) with client delete/renew/transfer/update locks. **None is currently on GitHub-Pages-ready DNS.**

| | abateinstitutions.com | abatehospital.com | abateas.com |
|---|---|---|---|
| **Registered / Expires** | 2023-05-26 / 2027-05-26 | 2023-05-26 / 2027-05-26 | 2021-06-25 / 2027-06-25 |
| **Nameservers** | ns1/ns2.dns-parking.com | ns1/ns2.dns-parking.com | pranab/saanvi.ns.cloudflare.com |
| **Apex A records** | 179.61.189.129, 91.108.100.63 (TTL 60) | 191.101.228.134, 179.61.189.80 (TTL 60) | 172.67.191.94, 104.21.92.97 (TTL 300) |
| **www record** | CNAME → `www.abateinstitutions.com.cdn.hstgr.net` → 179.61.189.86, 77.37.48.123 | CNAME → `www.abatehospital.com.cdn.hstgr.net` → 91.108.100.15, 179.61.189.188 | A → same Cloudflare edge IPs as apex (proxied) |
| **MX** | none (no email on this domain) | Google Workspace | Google Workspace |
| **Hosting** | **Hostinger** (`dns-parking.com` = Hostinger parking NS; A ranges 179.61.189.0/24 “HOSTINGER-CDN” SG, 91.108.100.0/24 “HOSTINGER-HOSTING” SG; www CNAMEs to `*.cdn.hstgr.net`) | **Hostinger** (same evidence) | **Cloudflare-proxied** — A records are Cloudflare edge IPs; origin hidden (UNVERIFIED) |

IP-ownership notes (RDAP ip lookups):

- 179.61.189.129 / 179.61.189.80 → “HOSTINGER-CDN”, 179.61.189.0–255, SG.
- 91.108.100.63 → “HOSTINGER-HOSTING”, 91.108.100.0–255, SG.
- 191.101.228.134 → network “IPXO” (Internet Utilities Europe and Asia Ltd, `netutils-mnt`, US). Hostinger association is **inferred** from the confirmed Hostinger IP on the same site; no PTR exists — treat as unverified.
- 172.67.191.94 / 104.21.92.97 (abateas.com) → Cloudflare edge IPs; the origin server IP cannot be determined from public DNS while the proxy is on.

DNS-provider split: `abateinstitutions.com` + `abatehospital.com` run **Hostinger DNS** with raw hosting IPs; `abateas.com` runs **Cloudflare DNS with proxy (orange cloud)**.

---

## 2 · GitHub Pages custom domain — exact DNS records

Project Pages URL: `https://lensboxpec-hash.github.io/od-course/` (user `lensboxpec-hash`). Sources: [managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [verifying a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) (official docs).

| Record type | Host / name | Value | TTL |
|---|---|---|---|
| **A** ×4 | `@` (apex) | `185.199.108.153` · `185.199.109.153` · `185.199.110.153` · `185.199.111.153` | 300–3600 |
| **AAAA** ×4 (optional) | `@` | `2606:50c0:8000::153` · `2606:50c0:8001::153` · `2606:50c0:8002::153` · `2606:50c0:8003::153` | 300–3600 |
| **CNAME** | `www` | `lensboxpec-hash.github.io` | 300–3600 |
| **TXT** (verification) | `_github-pages-challenge-lensboxpec-hash.<domain>` | the challenge code shown in Profile → Settings → Pages → Add a domain | default |

Verified doc nuances:

- The `www` CNAME points to `<user>.github.io` **excluding the repository name** — even for a project site (`/od-course/` is handled by GitHub automatically).
- Alternative for the apex: an ALIAS/ANAME record to the default domain is accepted **only** where the DNS provider supports ALIAS on the apex.
- Domain verification happens at the **profile level** (Profile → Settings → Pages → Add a domain), not in repo settings; verification only holds while the TXT record stays in DNS.
- Add/verify the domain in GitHub **before** pointing DNS (docs’ advice to avoid subdomain takeover), never use wildcard records (`*.example.com`), and tick **Enforce HTTPS** after the certificate provisions (can take up to 24 h).
- Apex + www both configured → GitHub Pages creates the redirects automatically.

### Repo-side steps

1. Repo **Settings → Pages** → “Custom domain” → enter domain → Save (branch publishing adds a `CNAME` file to the source branch root).
2. Add the DNS records above at the DNS provider.
3. Wait for the DNS check + certificate, then enable **Enforce HTTPS**.

---

## 3 · Registrar comparison (prices seen 2026-12-18, USD, excl. taxes)

Primary source: Porkbun’s official cost calculator ([.com](https://porkbun.com/about/domain-cost-calculator/com) / [.in](https://porkbun.com/about/domain-cost-calculator/in)); corroborated by [costgoat.com](https://costgoat.com/pricing/porkbun-domains) and others.

### .com

| Registrar | First year | Renewal | 5-year total | Notes |
|---|---|---|---|---|
| **Cloudflare Registrar** | $11.17 | $11.17 | $55.85 | At-cost, no markup; **requires Cloudflare nameservers**; cheapest renewal of the big four |
| **Porkbun** | $11.81 | $11.81 | $59.05 | Register = renew; free WHOIS privacy; no lock-in |
| **Namecheap** | $11.58 (promos ~$6.68–6.79 first year) | $20.18 | $92.30 | Large first-year/renewal gap |
| **GoDaddy** | $13.19 | $23.19 | $105.95 | Renewal listed $22.99–23.19 across sources |

### .in

| Registrar | First year | Renewal | 5-year total |
|---|---|---|---|
| **Porkbun** | $7.83 | $7.83 | $39.15 |
| **Namecheap** | $9.98 | $11.98 | $57.90 |
| **GoDaddy** | $12.99 | $12.99 | $64.95 |
| Cloudflare | — | — | does **not** sell `.in` |

---

## 4 · Recommendation

1. **Registrar pick: Porkbun** — sells both `.com` and `.in` at register = renew pricing, free privacy, no nameserver lock-in. Pick **Cloudflare Registrar** only for a `.com` when DNS will live on Cloudflare anyway (set the Pages records as DNS-only / grey-cloud). Stay on GoDaddy only if consolidating with the three existing domains outweighs the ~$10+/yr renewal premium.
2. Buy the domain (e.g. `od-course.in` at $7.83/yr, or a `.com` at $11.81/yr).
3. Verify the domain first in GitHub profile settings (TXT `_github-pages-challenge-lensboxpec-hash.<domain>`).
4. Repo Settings → Pages → add the custom domain → Save.
5. At the registrar DNS: apex A ×4 → the four Pages IPs (optionally AAAA ×4), `www` CNAME → `lensboxpec-hash.github.io`. No wildcards. TTL 300–3600.
6. After DNS checks pass, enable **Enforce HTTPS** (up to 24 h for the cert).

### Migrating one of the existing Abate domains to Pages later

Same record swap at the current DNS zone: Hostinger DNS for `abateinstitutions.com` / `abatehospital.com`; for `abateas.com` set the Pages records as **DNS-only** in Cloudflare (not proxied). All three renew May–June 2027; none currently publishes from GitHub Pages.
