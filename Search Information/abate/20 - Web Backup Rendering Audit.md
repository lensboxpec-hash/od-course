---
title: "Web Backup Rendering Audit (Note 20)"
tags: [abate, backup, rendering, technical]
created: 2026-12-18
updated: 2026-12-18
---

← Back to [[Search Info Master]]

# 20 — Web Backup Rendering Audit

Computed over `Web backup file/` on 2026-12-18 to answer "why do some backed-up pages render broken, and how does the viewer fix it".

| Site | HTML pages | pages w/ inline `<style>` | relative asset refs | missing refs | vendor/asset files |
| --- | --- | --- | --- | --- | --- |
| abateas.com | 122 | 122 | 129 | 129 (100%) | 419 |
| abatehospital.com | 146 | 146 | 1059 | 1059 (100%) | 10 |
| abateinstitutions.com | 180 | 180 | 1183 | 887 (74%) | 137 |
| saiac.ch | 1 | 0 | 0 | 0 (0%) | 13 |

## Why pages can look broken outside their site
1. **Relative paths** — pages reference `assets/…` relative to the ORIGINAL URL path; when opened as flat files, CSS/images 404. The viewer therefore renders HTML files inside a sandboxed iframe with an injected `<base href>` pointing at the file's own directory on the site, so relative refs resolve from the GitHub Pages tree.
2. **Scripts disabled by design** — the iframe sandbox blocks JavaScript; layout, CSS, images render, but carousels/menu JS do not run. This is intentional (safety + fidelity of the frozen snapshot).
3. **Truly missing assets** — the crawl captured pages + vendor JS but not every image; the missing-refs column above quantifies that per site. These pages show gaps regardless of viewer.
4. **Markdown notes** — the viewer's own renderer (not Obsidian) draws tables, callouts, wikilinks, evidence-highlight blocks and images; formatting glitches seen earlier were renderer gaps, fixed in UI v3.

## Recommendations kept on file
- Re-crawl with `--page-requisites` (full asset pass) would zero the missing column.
- For saiac.ch, no crawl is possible (challenge wall); its folder intentionally holds evidence notes + the CAPTCHA capture, not HTML.
