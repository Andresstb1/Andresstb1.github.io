# andresstb1.github.io

Personal site of Andrés Sánchez-Toril: post-quantum cryptography, quantum communication and integrated photonics.

Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Editing content

Most text lives in one file: `src/data/site.ts` (experience, education, selected work, skills, contact links).

| What | Where |
| --- | --- |
| Home page sections | `src/pages/index.astro` |
| Scroll animation in the hero | `src/components/HeroLock.astro` |
| Thesis page | `src/pages/thesis.astro` |
| Project pages | `src/pages/work/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| PDFs (CV, thesis, papers) | `public/docs/`, `public/papers/` |
| Images | `public/img/` |

Design rules for future changes are in `.claude/skills/portfolio-art-direction/SKILL.md`.

## Running locally

Requires Node.js 22.23 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
