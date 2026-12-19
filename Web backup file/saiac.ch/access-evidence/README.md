# Access evidence — saiac.ch (SiteGround CAPTCHA gate)

Captured: **2026-12-18**, 10:47:25–10:50 UTC (see per-file timestamps below).
Purpose: document that saiac.ch serves a SiteGround CAPTCHA challenge to automated requests, and that no content/asset could be retrieved. **No bypass was attempted and nothing was saved from inside the captcha.**

## Curl command lines (verbatim, run from this directory)

```bash
# 1. Home — 2026-12-18 10:47:25 UTC
curl -s -D headers-home.txt --max-time 30 https://saiac.ch/ -o challenge-home.html
# 2. robots.txt — 2026-12-18 10:47:25 UTC
curl -s -D headers-robots.txt --max-time 30 https://saiac.ch/robots.txt -o challenge-robots.txt
# 3. sitemap.xml — 2026-12-18 10:47:25 UTC
curl -s -D headers-sitemap.txt --max-time 30 https://saiac.ch/sitemap.xml -o challenge-sitemap.xml
# 4. RSS feed — single documented attempt — 2026-12-18 10:47:37 UTC
curl -s --max-time 20 -D headers-feed.txt https://saiac.ch/feed -o challenge-feed.txt
# 5. Wayback CDX check — 2026-12-18 10:47:44 UTC
curl -s --max-time 30 "https://web.archive.org/cdx/search/cdx?url=saiac.ch&matchType=domain&fl=timestamp,original,statuscode&limit=50" -o wayback-cdx-saiac-ch.txt
```

## Files and what each is

| file | what it is | result |
|---|---|---|
| `challenge-home.html` | body returned for `https://saiac.ch/` (168 bytes) | SiteGround challenge: meta-refresh to `/.well-known/sgcaptcha/?r=%2F&y=ipr:47.57.232.232:...` — NOT the real home page |
| `headers-home.txt` | response headers for `/` | **HTTP/2 202**, `sg-captcha: challenge`, `x-robots-tag: noindex`, `server: nginx`, `host-header: 8441280b0c35cbc1147f8ba998a563a7`, `cache-control: no-store,no-cache,max-age=0` |
| `challenge-robots.txt` | body returned for `/robots.txt` (178 bytes) | same challenge page, not a robots file |
| `headers-robots.txt` | response headers for `/robots.txt` | HTTP/2 202, `sg-captcha: challenge` |
| `challenge-sitemap.xml` | body returned for `/sitemap.xml` (179 bytes) | same challenge page, not a sitemap |
| `headers-sitemap.txt` | response headers for `/sitemap.xml` | HTTP/2 202, `sg-captcha: challenge` |
| `challenge-feed.txt` | body returned for `/feed` (172 bytes) — single attempt, not retried | same challenge page; `content-type: text/html` — RSS feed also gated |
| `headers-feed.txt` | response headers for `/feed` | HTTP/2 202, `sg-captcha: challenge`, `content-length: 172` |
| `wayback-cdx-attempt.log` | transcript of the Wayback Machine CDX re-check | API **unreachable** from this sandbox (not an empty result — see below) |

## Key findings

1. **Every saiac.ch URL tried returns HTTP 202 with `sg-captcha: challenge`** (home, robots.txt, sitemap.xml, feed). Response bodies are 168–179-byte meta-refresh interstitials pointing at `/.well-known/sgcaptcha/`. `x-robots-tag: noindex` is set on the challenge responses.
2. No real page HTML, sitemap, robots directives or RSS could be obtained; therefore no asset URLs could be discovered from the live site.
3. **Wayback re-check failed as a network failure, not an empty result**: curl to `https://web.archive.org/cdx/search/cdx?url=saiac.ch&matchType=domain&fl=timestamp,original,statuscode&limit=50` timed out twice (exit 28 at 30 s and 90 s), `https://web.archive.org/` root returned HTTP 000 after a 60 s connect timeout, and a WebFetch attempt also timed out. `wayback-cdx-saiac-ch.txt` was never created. Conclusion: zero-snapshot status could not be re-verified from this sandbox; it rests on the earlier same-day check (recorded in the Web Index).
4. Per instructions, the captcha was not solved, bypassed or followed (the meta-refresh target was never fetched), and no cookies/session state were pursued.
