# SEO and architecture notes

## Central SEO configuration

SEO metadata is managed in frontend/src/seo/.

- siteConfig.ts is the source of truth for the current site origin, brand title, description, locale, social image, and theme color.
- SEO.tsx and generateMetadata.ts provide page metadata, canonical URLs, Open Graph, and Twitter tags.
- schemas/ contains reusable Schema.org structured-data builders.
- scripts/generate-sitemap.ts builds the sitemap from the route registry and project data.
- public/robots.txt points crawlers to the sitemap.

## Public pages

The router includes Home, About, Services, Works, Courses, Contact, Privacy, Terms, project detail routes, and a catch-all 404 page.

The build prerenders public routes using the Vite prerender plugin. The route list is maintained in frontend/vite.config.ts; keep it aligned with the router and sitemap generator when adding or removing public pages.

## Build checks

Run from frontend/:

~~~bash
bun run typecheck
bun run lint
bun run build
~~~

The build runs the sitemap generator before TypeScript checking and the Vite production build.

## Deployment configuration

- The canonical origin is configured in frontend/src/seo/siteConfig.ts.
- The same origin is used by canonical metadata, prerender asset rewriting, and sitemap generation.
- Vercel environment variables required by integrations: YOUTUBE_API_KEY for YouTube-backed course data and RESEND_API_KEY for the contact form.
- CONTACT_TO_EMAIL and RESEND_FROM_EMAIL are optional overrides.

Never commit API keys or other secrets to the repository.