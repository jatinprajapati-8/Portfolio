# Jatin Prajapati — Portfolio

A responsive, single-page portfolio for presenting Jatin's introduction, skills,
projects, resume, certifications, and contact information.

## Technology

- React 19 and JSX
- Vite 7
- Tailwind CSS 4 with the Vite plugin and project theme tokens
- Framer Motion and Lucide React
- ESLint 9

The page uses a lightweight dark-only canvas particle network behind a
separately animated developer-focused hero. Both respect reduced-motion
preferences; the canvas adapts its density and frame rate to pointer and
viewport characteristics. See [docs/ANIMATIONS.md](./docs/ANIMATIONS.md) for
the animation architecture and tuning details.

## Getting started

```sh
npm install
npm run dev
```

Available commands:

```sh
npm run lint      # Run ESLint
npm run build     # Create a production build in dist/
npm run preview   # Serve the production build locally
```

There is no automated test script configured.

## Contact form setup

The contact form submits `name`, `email`, and `message` as `FormData` to the
endpoint configured by `VITE_SHEET_API`. Add this variable to an ignored local
`.env.local` file to enable submissions. Without it, the form explains that it
is unavailable and keeps the submit button disabled. Do not commit credentials
or private endpoint values.

## Project layout

- `src/components/`: reusable navigation, layout, and interaction components
- `src/data/`: project, certification, and categorized skills content
- `src/sections/`: the page's six content sections
- `src/assets/`: profile image and resume PDF
- `public/`: favicon and other public static files

See [AGENTS.md](./AGENTS.md) for the architecture, dark-only styling, file
responsibilities, and conventions for future code changes.
See [docs/SEO.md](./docs/SEO.md) for metadata, crawler policy, structured data,
and the production-domain requirements for canonical URLs and a sitemap.
