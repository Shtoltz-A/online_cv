# Signal CV — animated online CV for an AI engineer

A single-page, fully animated CV template (React + Vite + Tailwind v4) with a
neural-network hero canvas, decode-text effects, live status card, typed
terminal, scroll-driven timeline, skill signal meters, capability radar,
filterable projects and a print-optimized “Download CV” output.

## Make it yours

All content lives in **one file**: `src/data/resume.ts`
(name, roles, experience, skills, projects, education, contact links).
Colors and fonts are tokens at the top of `src/index.css`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub / GitLab / Bitbucket).
2. In Vercel: **Add New → Project → Import** the repo.
3. Vercel auto-detects Vite (`vercel.json` pins build + output settings).
4. Click **Deploy** — done. No environment variables required.

Or with the CLI: `npx vercel --prod`.

## Notes

- **Download CV** opens the browser print dialog with a dedicated clean,
  light print stylesheet — save as PDF.
- **`npm run cv:docx`** generates a 2-page Word version
  (`cv-andrii-dmytriiev.docx`) from `src/data/resume.ts`, styled after the
  dark on-screen theme — see `scripts/make-cv-docx.mjs`.
  Add `-- --light` (or run `node scripts/make-cv-docx.mjs --light`) for a
  printable light-theme copy (`cv-andrii-dmytriiev-light.docx`).
- **Save contact** downloads a real `.vcf` vCard generated from the data file.
- Respects `prefers-reduced-motion`; canvas pauses off-screen / hidden tab.