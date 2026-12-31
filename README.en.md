# Cleriston Pereira · Portfolio v2

**[Visit the portfolio](https://cleristonmp.github.io/portfolio-v2/)** · [Português (Brasil)](README.md)

A portfolio of web and native Android development. The galleries show how each project works, from user tasks to implementation decisions.

## What to explore

- **[Projects](https://cleristonmp.github.io/portfolio-v2/#projects)** — read the Reports Registry commercial case study, watch Audience-Counter in action and explore the workflows in Web Matrículas and the educational project DS Commerce. Galleries include categories, thumbnails, image zoom and on-demand video.
- **Profile and training** — practical skills, certificates you can enlarge and a downloadable PDF résumé in the selected language.
- **Brazilian Portuguese and English** — language preferences persist across visits when local storage is available. The interface supports keyboard navigation, focus restoration after dialogs and reduced motion.
- **Contact** — the form validates input locally and submits through Formspree. Visitors can also sign in to LinkedIn to send a message.

## Architecture

A React and TypeScript single-page application built with Vite. It uses CSS with [design tokens](docs/DESIGN_TOKENS.md) and Lucide icons.

| Directory                           | Responsibility                                             |
| ----------------------------------- | ---------------------------------------------------------- |
| `src/content`                       | Typed contracts, projects, skills and media inventory      |
| `src/i18n`                          | Translations, language preferences and document updates    |
| `src/sections` and `src/components` | Page sections, shared controls, galleries and contact form |
| `src/styles` and `src/motion`       | Styles, section reveals and motion behavior                |
| `public/assets`                     | Local static assets                                        |
| `tests` and `scripts`               | Behavior tests and content checks                          |

## Local setup

Use Node.js 22.16.0 or later in the 22.x series and npm.

```sh
git clone https://github.com/CleristonMP/portfolio-v2.git
cd portfolio-v2
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Vite. Leave `VITE_FORMSPREE_ENDPOINT` unset to explore the site with submissions disabled. Variables prefixed with `VITE_*` are public in the browser bundle. Configure the recipient only in Formspree.

## Quality checks

```sh
npm run typecheck
npm run lint
npm run format:check
npm test
npm run verify
```

Vitest and Testing Library cover user interactions. The `verify` command checks content, local assets and translation parity.

## Build and publication

| Path             | Build                   | Preview                   |
| ---------------- | ----------------------- | ------------------------- |
| `/`              | `npm run build`         | `npm run preview`         |
| `/portfolio-v2/` | `npm run build:subpath` | `npm run preview:subpath` |

The [build workflow](.github/workflows/pages-candidate.yml) compiles a pinned revision for the GitHub Pages path. The [manual publishing workflow](.github/workflows/pages-publish-candidate.yml) verifies the source, build run and artifact integrity using SHA-256 before deployment.

## Static HTML and discovery

Both builds run [prerendering](scripts/prerender.mjs) with Vite and React DOM Server and validate the HTML and sitemap. Each language has a complete document. React hydrates it to activate galleries and the form. The URL takes precedence over stored preferences. The language switch preserves the section fragment.

- Use `/` and `/en/` at the root, or `/portfolio-v2/` and `/portfolio-v2/en/` in the Pages preview.
- [Metadata](src/i18n/seo.ts) and translations supply canonical links, hreflang, Open Graph, Twitter Cards and JSON-LD. The sitemap uses the production origin. Crawl control via `robots.txt` depends on the root of `cleristonmp.github.io`.
- Icons and social cards are included in `public/`. Optional export with `node scripts/brand-assets.mjs` requires Sharp in the environment and uses Segoe UI. Regular builds use the existing files.

## Author

Cleriston Pereira · [GitHub](https://github.com/CleristonMP) · [LinkedIn](https://www.linkedin.com/in/cleriston-pereira-a60a471bb)
