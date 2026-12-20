# `public/assets/` — where every asset is used

Served hash-free at `/assets/…`, grouped by the feature that uses them.

| Folder | Used by |
| ------ | ------- |
| `brand/` | logo (header, footer), share card |
| `about/` | team photos — `constants/about.ts` |
| `projects/<id>/` | real screenshots for each work — `constants/home.ts`, shown in `ProjectCard` and the project page |

Root-level public files are conventions: `favicon.svg`, `og-image.png`, `robots.txt`, `sitemap.xml`.
Do not move them into `assets/` without updating `index.html` and `src/seo/`.

Add an asset to its feature folder, reference it by absolute URL (`/assets/<folder>/<name>.<ext>`),
add a row above, and optimize first (PNG/WebP ≤ ~200 KB).
