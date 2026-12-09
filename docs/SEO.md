# Technical SEO

## Metadata and structured data

`index.html` sets the document language, a descriptive title and meta
description, Open Graph title/description/type, Twitter card/title/description,
and the existing SVG favicon. It includes `Person` and `WebSite` JSON-LD using
the verified portfolio name, description, and LinkedIn profile URL. No
employer, qualification, or preview image is fabricated.

The permanent `theme-color` meta tag matches the dark background and is
defined directly in `index.html`; no JavaScript theme initialization is used.

## Crawling and sitemap

`public/robots.txt` allows all crawlers and does not block public assets. It
does not reference a sitemap because no production site URL is configured.
There is deliberately no `public/sitemap.xml` yet: the Git remote identifies
the source repository, not a confirmed public portfolio domain.

Before publishing a sitemap or canonical URL:

1. Confirm the production origin and preferred canonical host with the site
   owner.
2. Set one canonical URL for the portfolio homepage in `index.html`.
3. Generate `public/sitemap.xml` with only that homepage URL (this is a
   single-page site; section anchors are not separate pages).
4. Add the absolute sitemap URL to `public/robots.txt` and validate the final
   built XML and crawler response.

Do not use the GitHub repository URL, the local Vite origin, or an assumed
hosting-provider domain as the canonical portfolio address.

## Current SEO considerations

- The page uses a single semantic `main`, a primary hero heading, section
  headings, descriptive profile-image alt text, and crawlable section content.
- The profile photo is eager/high-priority with intrinsic dimensions; no other
  portfolio images currently require lazy loading.
- System fonts are used, so there are no external font requests or font-layout
  shifts.
- External project/contact links retain their current destinations; links that
  open new tabs use `rel="noreferrer"`.
- An Open Graph image and `twitter:image` are omitted because no dedicated,
  approved social-preview asset and no production URL are configured.
