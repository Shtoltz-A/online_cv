# Signal CV — animated online CV

The online CV of Andrii Dmytriiev (AI Engineer): a single-page, fully animated
résumé site that demonstrates the engineering it advertises. No UI kit, no
animation library — every effect is hand-rolled, the whole site builds into
**one self-contained HTML file**, and every output (screen, print, Word,
vCard) is generated from a single typed data file.

Repository: <https://github.com/Shtoltz-A/online_cv>

## Tech stack

| Layer        | Choice                                                                     |
| ------------ | -------------------------------------------------------------------------- |
| UI           | React 19 · TypeScript 5.9 (strict)                                          |
| Build        | Vite 7 · `vite-plugin-singlefile` — output is a single self-contained HTML  |
| Styling      | Tailwind CSS v4 (`@tailwindcss/vite`) with design tokens in `src/index.css` |
| Class utils  | clsx + tailwind-merge (`src/utils/cn.ts`)                                   |
| Icons        | lucide-react                                                                |
| Animation    | **Zero libraries** — custom hooks over requestAnimationFrame, Canvas 2D and IntersectionObserver |
| Fonts        | Space Grotesk · Manrope · IBM Plex Mono (Google Fonts)                      |
| Deployment   | Vercel (`vercel.json`: Vite preset + SPA rewrites), no env vars             |

## What's on the page

- **Hero** — animated neural-network canvas background, scramble/decode name,
  rotating roles with terminal-style typing, live local-time "Human Agent
  Profile" portrait card, availability badge, scrolling tech-stack ticker.
- **About** — focus areas plus a self-documenting typewriter terminal that
  prints `whoami`, career stats and current status.
- **Experience** — timeline with a scroll-driven progress rail; roles are
  color-coded across three career eras (Telecom → Software → AI), each card
  with impact bullets and its per-role tech stack.
- **Skills** — five grouped skill boards (AI & LLM engineering, backend,
  project management, telecom, frontend).
- **Projects** — category-filterable project cards (pill filters with live
  counts) with 3D tilt-on-pointer and glare, linking to source and demo.
- **Education** — degrees, internship, certifications and language levels.
- **Quotes** — light-hearted interlude (human philosophers × AI).
- **Contact** — mail draft link, GitHub/LinkedIn, and a **vCard (.vcf)
  download** generated client-side from the data file.
- Sticky nav with scroll-spy section highlighting; skip-to-content link.

## Engineering highlights

- **No animation dependencies.** Decode-text, typewriter, count-up, clock,
  scroll-spy and scroll-progress are ~10 small custom hooks (`src/hooks.ts`)
  using requestAnimationFrame, Canvas 2D and IntersectionObserver — no
  Framer Motion, no GSAP, no jQuery.
- **Performance-conscious.** The hero canvas pauses when off-screen or on a
  hidden tab; scroll progress is written straight to the DOM (no re-renders);
  reveal animations are one-shot IntersectionObserver subscriptions.
- **Accessibility.** Full `prefers-reduced-motion` support (every effect
  degrades to its final state), skip link, semantic landmarks, ARIA labels.
- **Content-as-data.** All résumé content — profile, roles, skills, projects,
  education, contact — lives in one typed module, `src/data/resume.ts`;
  colors and fonts are Tailwind v4 `@theme` tokens at the top of
  `src/index.css`.
- **Multi-format outputs from the same data:**
  - a dedicated print stylesheet (letterhead with photo, 2-column grids,
    break control) so the browser's Print → PDF produces a clean CV;
  - `npm run cv:docx` generates a Word CV with **no Office library** — the
    script writes raw OOXML and packs the `.docx` ZIP itself
    (`scripts/make-cv-docx.mjs`, `-- --light` for a print-friendly theme);
  - `buildVCard()` emits a standards-compliant `.vcf` contact card.
- **Single-file build.** `vite-plugin-singlefile` inlines JS and CSS into one
  `dist/index.html` — trivially hostable anywhere.
- **Render smoke test.** `node scripts/ssr-check.mjs` SSR-renders the whole
  app through Vite and asserts all sections/markers are present.

## Project structure

```
src/
  data/resume.ts        single source of truth for all content
  components/           Nav · Hero (+ NeuralCanvas, ticker) · About ·
                        Experience · Skills · Projects · Education ·
                        Quotes · Contact · ui (shared primitives)
  hooks.ts              scramble · typewriter · clock · count-up ·
                        scroll-spy · scroll-progress · in-view · reduced-motion
  index.css             Tailwind v4 @theme tokens, HUD effects, print CSS
  utils/cn.ts           clsx + tailwind-merge helper
scripts/
  make-cv-docx.mjs      resume.ts → OOXML → .docx, zero dependencies
  ssr-check.mjs         SSR render-path smoke test
public/                 portrait, downloadable PDF, generated Word copies
```

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/index.html (single file)
npm run preview    # serve the production build locally
npm run cv:docx    # regenerate the Word CV (add -- --light for the light theme)
```

## Deploy

Vercel picks this up with zero configuration (`vercel.json` pins the Vite
build command, `dist/` output and SPA rewrites; no environment variables):

1. Push the repository to GitHub / GitLab / Bitbucket.
2. **Add New → Project → Import** on Vercel.
3. **Deploy** — or from the CLI: `npx vercel --prod`.

## Notes

- **Download CV** downloads a pre-generated PDF (`profile.pdf` in
  `src/data/resume.ts` points at `public/`); the print stylesheet remains
  available via the browser's own Print → PDF (Ctrl/Cmd+P).
- **Save contact** downloads a real `.vcf` vCard built from the data file.
- Respects `prefers-reduced-motion`; canvas pauses off-screen / hidden tab.
