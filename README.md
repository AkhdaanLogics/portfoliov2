# Muhammad Akhdaan — Portfolio

A faithful rebuild of the Dennis Snellenberg portfolio layout, rebranded for
Muhammad Akhdaan (AI Engineer, Klaten, Indonesia). Project covers and galleries
come from Akhdaan's real projects at https://akhdaan.vercel.app/projects.
Person imagery in `public/media/` is still the placeholder SVG set — swap in
real photos using the same filenames (`hero-portrait.svg`, `about-street.svg`,
`feature-portrait.svg`, `avatar.svg`) when available.

## Stack

- Next.js 16.5 (App Router, Turbopack) + React 19 + TypeScript
- GSAP 3.15 + `@gsap/react`, Lenis smooth scroll
- SCSS (no Tailwind); local Switzer fonts (`src/app/fonts/`)

## Commands

```bash
npm run dev     # development server (http://localhost:3000)
npm run build   # production build — all routes prerendered
npm run start   # production server
npm run lint    # ESLint
npx tsc --noEmit
```

## Structure

| Path | What |
| --- | --- |
| `src/lib/site.ts` | Identity (Muhammad Akhdaan — AI Engineer), nav, intro/about copy, timezone, `mailtoHref()` |
| `src/lib/projects.ts` | 8 projects (AMIKOM Tools, Gold Tracker & Predictor, KerjainMas, Bali Trips, Intelektro, My Notetify, Scrap Aja, Sulap Tugas) — edit titles/covers here |
| `src/components/` | Shell: preloader, header, menu overlay, hero, work list/index, footer, meta bar, contact form |
| `src/app/styles/` | `base`, `chrome`, `home`, `work`, `project`, `about`, `contact`, `footer`, `responsive` |
| `src/app/page.tsx`, `work/`, `about/`, `contact/` | Routes |
| `public/media/project-*.png` | Real project screenshots from akhdaan.vercel.app |

Routes: `/`, `/work`, `/work/[slug]` (8 SSG pages), `/about`, `/contact`.

## Notes

- The contact form is front-end only: submitting composes a `mailto:` link
  via `mailtoHref()` in `src/lib/site.ts`. Swap `onSubmit` in
  `src/components/contact-form.tsx` for a real endpoint when deploying.
- Layout metrics are tuned at a 1440px reference width using `vw` units
  (root font-size `1.2vw`); titles measure 88.2px/1.065 at that width.
- Project categories drive the `/work` filter pills: `AI`, `Web`, `Tools`.
