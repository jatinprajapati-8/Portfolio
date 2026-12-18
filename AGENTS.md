# Project Context

## Overview

This repository contains Jatin Prajapati's responsive, single-page portfolio.
It presents an introduction, categorized skills, selected projects, a
downloadable resume, certifications, and contact information. Preserve its
existing personal content, external destinations, single-page structure, and
section IDs (`home`, `about`, `experience`, `projects`, `resume`,
`certifications`, `contact`)
when making changes.

## Technology

- React 19 with JSX and ES modules
- Vite 7 for development and production builds
- Tailwind CSS 4 through `@tailwindcss/vite`
- Framer Motion for transitions, reveals, and the magnetic button
- Lucide React for interface and skills icons
- ESLint 9 with React Hooks and Fast Refresh rules

No TypeScript source, router, state-management library, or automated test
runner is currently configured.

## Directory Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── me.jpeg
│   │   └── resume.pdf
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── Navbar.jsx
│   │   ├── ParticleNetwork.jsx
│   │   └── SectionWrapper.jsx
│   ├── data/
│   │   ├── certifications.js
│   │   ├── experience.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   └── Resume.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── docs/
│   ├── ANIMATIONS.md
│   └── SEO.md
├── AGENTS.md
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
└── vite.config.js
```

## Application Architecture

`src/main.jsx` mounts the app directly.
`src/App.jsx` wraps content in Framer Motion's reduced-motion configuration,
mounts the decorative particle canvas behind the page content, and composes
the page in this order: Navbar, Home, About, Experience, Projects, Resume,
Certifications, Contact, and Footer.

### Source responsibilities

- `src/components/Navbar.jsx`: desktop and mobile section navigation, active
  section tracking, and keyboard-accessible mobile drawer.
- `src/components/Footer.jsx`: page footer.
- `src/components/MagneticButton.jsx`: reusable motion-enhanced button or link;
  supports `as="a"` and respects reduced-motion preference.
  dark-only particle network, gentle desktop pointer response, adaptive
  density, and visibility/reduced-motion controls.
- `src/components/SectionWrapper.jsx`: consistent section spacing and accessible
  section heading.
- `src/components/ScrollControls.jsx`: lightweight `2px` top reading-progress
  bar (driven via `requestAnimationFrame` + ref transform) and safe-area-aware
  Back-to-Top button.
- `src/data/projects.js`: project card text, tags, dates, status, and links.
- `src/data/experience.js`: verified LinkedIn professional experience entries
  and the LinkedIn profile URL. Entries contain role, company, employment type,
  dates/duration, work mode, location when supplied, and listed technologies.
  Do not infer responsibilities or achievements that are not present in the
  source profile.
- `src/data/certifications.js`: certification records.
- `src/data/skills.js`: categorized skills and Lucide icon components. React
  Native is represented by the Lucide `Atom` icon. Current language skills are
  JavaScript, TypeScript, and Java; the remaining skills are grouped by
  frontend, backend, mobile, and databases/tools.
- `src/sections/Home.jsx`: staggered hero headline, skill-backed React Native
  badge, profile image, section CTAs, and scroll indicator. Framer Motion
  animations respect reduced-motion preference.
- `src/sections/About.jsx`: biography and categorized skills rendering.
- `src/sections/Experience.jsx`: dedicated professional experience section,
  sourced from `src/data/experience.js`, with semantic role cards and a verified
  LinkedIn profile link.
- `src/sections/Projects.jsx`: project cards and accessible external links.
- `src/sections/Resume.jsx`: resume download and new-tab preview.
- `src/sections/Certifications.jsx`: certification list rendering.
- `src/sections/Contact.jsx`: contact details and environment-configured message
  form with submission feedback.

## Dark-Only Design System

The portfolio is permanently dark. `index.html` sets `<html lang="en" class="dark">`
directly, and `src/index.css` defines the centralized dark tokens on `:root`.
There is no JavaScript theme detection, persistence, provider, context, or
toggle. The page therefore loads dark immediately without a light-theme flash.

The tokens are `--bg`, `--fg`, `--muted`, `--line`, `--card`, `--card2`,
`--danger`, `--accent`, and `--accent-hover`. Particle colors use
`--particle-rgb`, `--particle-opacity`, `--particle-line-opacity`, and
`--particle-glow-opacity`. Tailwind theme colors in `tailwind.config.js` map
utilities to these tokens. The legacy config remains loaded by Tailwind CSS 4
through `@config` in `src/index.css`; preserve this directive for utilities
such as `bg-bg`, `text-fg`, and `border-line`.

## Spacing and Scroll Behavior

- `SectionWrapper` centrally controls the shared section rhythm: `py-10` on
  small screens and `md:py-16` on larger screens, with a `mb-5 md:mb-6` heading gap.
  About, Experience, Projects, Resume, Certifications, and Contact inherit this
  spacing without section-specific overrides.
- Home uses a tighter, content-specific rhythm: `pt-6 md:pt-16`, `pb-6 md:pb-8`,
  `py-7 md:py-12` inside its hero card, and a smaller scroll-indicator gap.
- Section anchors retain `scroll-mt-24` (96px), which keeps their heading below
  the sticky Navbar. The active-section detector uses a 128px threshold so the
  next section does not activate too early. It also selects Contact at the
  page bottom, where the final section cannot reach the threshold.
- Navigation continues to use native `scrollIntoView`, passive scroll listeners,
  and reduced-motion-aware scrolling. No scroll library or IntersectionObserver
  is required.

## Animation Architecture

- `ParticleNetwork` owns its canvas animation loop and particle data in an
  effect/ref, outside React's render state. It uses `requestAnimationFrame`,
  resizes with the viewport, caps device pixel ratio at `1.5`, and caps the
  network at 96 particles. Each particle has an independent speed, heading,
  and gradual turn rate, so it drifts continuously without pointer input and
  gently bounces at the viewport bounds.
- Particle count scales with viewport area: desktop targets one particle per
  18,000 pixels (minimum 24); coarse-pointer devices target one per 24,000
  pixels (minimum 16). Connection distance scales with viewport dimensions and
  is clamped to 84–138 pixels on desktop or 70–138 pixels on coarse pointers.
- Desktop rendering targets 60 FPS; coarse-pointer rendering targets 30 FPS.
  Desktop pointer movement adds a small, quickly decaying repulsion impulse to
  nearby particles within a 150-pixel radius. It is secondary to autonomous
  movement; coarse-pointer devices do not require cursor interaction.
- Canvas colors are read once from the permanent dark `--particle-rgb`,
  `--particle-opacity`, `--particle-line-opacity`, and
  `--particle-glow-opacity` CSS variables. These use the shared green `--accent`
  token. Keep these values in `src/index.css`.
- Connection checks compare squared distances before calculating a square
  root; canvas opacity is used instead of allocating color strings per
  particle/connection.
- The canvas is `aria-hidden` and pointer-transparent. Rendering pauses while
  the canvas is outside the viewport or the document is hidden; animation
  frames, observers, and event listeners are cleaned up when it unmounts.
  Pointer listeners are attached only for fine-pointer, motion-enabled use.
- With `prefers-reduced-motion: reduce`, the canvas draws a static network
  without the animation loop or pointer effect. The hero entrance and scroll
  indicator do not animate, the text highlight is static, and smooth scrolling
  is disabled.
- The hero has a separate animation treatment from the canvas: staggered
  headline words, a subtle CSS gradient highlight, a skill-data-driven React
  Native badge, an entrance for content and portrait, and a restrained scroll
  indicator. See [docs/ANIMATIONS.md](./docs/ANIMATIONS.md) for tunable values
  and implementation details.

## Technical SEO

- `index.html` defines English language metadata, title/description, Open Graph
  and Twitter text tags, a permanent dark `theme-color`, the SVG favicon, and
  `Person`/`WebSite` JSON-LD using verified portfolio details only.
- The Person schema includes the verified LinkedIn profile URL through `sameAs`.
  Employment details remain in rendered Experience-section HTML and are not
  duplicated in JSON-LD unless verified company URLs and employment schema
  fields are available.
- `public/robots.txt` allows crawlers and does not block public assets. It has
  no sitemap directive because the real production domain is not configured.
- Do not add a canonical URL, sitemap URL, or social image until the production
  domain and an approved preview asset are confirmed. See [docs/SEO.md](./docs/SEO.md).

## Content and Environment

- Keep project, certification, and skill records in their corresponding
  `src/data/` modules; do not duplicate them in presentation components.
- Profile media and the resume are imported from `src/assets/`; the favicon is
  served from `public/`.
- The contact form reads `VITE_SHEET_API` and posts `name`, `email`, and
  `message` as `FormData`. If unset, the form displays an unavailable message
  and disables submission. Configure it in an ignored local `.env.local` file;
  never commit private endpoint values or credentials.
- Keep project and contact links unchanged unless explicitly requested.

## Development and Validation

```sh
npm run dev       # Start the Vite development server
npm run lint      # Run ESLint
npm run build     # Create a production build in dist/
npm run preview   # Preview the production build
```

Run `npm run lint` and `npm run build` after code changes. There is no automated
test script; interactive browser behavior may need manual verification.
For animation-specific architecture, performance controls, and accessibility
behavior, see [docs/ANIMATIONS.md](./docs/ANIMATIONS.md).
Technical SEO metadata, structured data, and production-domain requirements
are documented in [docs/SEO.md](./docs/SEO.md).

## Coding and UX Conventions

- Keep the portfolio a single page and preserve its section IDs and navigation
  behavior.
- Follow existing functional React, JSX, ES module, and Tailwind utility-class
  patterns. Prefer small, focused changes over new abstractions.
- Reuse shared components and existing data modules where appropriate.
- Maintain responsive layouts, theme tokens, visible keyboard focus, semantic
  headings/landmarks, and accessible names for icon-only controls.
- Respect `prefers-reduced-motion` for animations and programmatic scrolling.
- Keep external links safe (`rel="noreferrer"` when opening a new tab) and retain
  meaningful image alt text.
- Update `package.json` and `package-lock.json` together when changing
  dependencies or scripts.

## Known Limitations

- No automated unit, integration, or accessibility test suite is configured.
- The contact form requires a privately configured `VITE_SHEET_API` endpoint;
  sending a real message cannot be validated without it.
- Open Graph and Twitter text metadata and Person/WebSite JSON-LD are present.
  No production domain or social preview image is configured, so canonical
  metadata and a sitemap are intentionally omitted. See [docs/SEO.md](./docs/SEO.md)
  for the publishing requirements.
