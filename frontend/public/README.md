# `public/`

Served verbatim at the site root (`/favicon.svg`, …) — referenced from
`../index.html`; do **not** import files from here in code (that's what
`../src/assets/` is for).

| File / folder    | Status |
| ---------------- | ------ |
| `favicon.svg`    | ✅ referenced by `index.html` and the organization schema (copy of the Khawarizm logo emblem) |
| `og-image.png`   | ✅ default social-share card, referenced by `src/seo/siteConfig.ts` (regenerate with `bun scripts/generate-og-image.ts`) |
| `assets/`        | ✅ feature-grouped images — see [`assets/README.md`](./assets/README.md) for the full map |
| `robots.txt`     | ✅ crawler rules |
| `sitemap.xml`    | ✅ generated sitemap |

When adding: hash-free, referenced by absolute URL (`/…`) only. If the
file is not shipped to the browser, keep it outside `public/` (see
`../unused-assets/`).
