# The Studio Infinito — website source

Source for **The Studio Infinito by Sunny Sobhani**, an interior design, space planning and execution practice based in Ulhasnagar. The production domain is `thestudioinfinito.com`.

This repository holds the site exported from Lovable. It is the starting point for:

1. an interim, **unindexed** static preview on GitHub Pages; and
2. the final WordPress build (Elementor Free compatible theme plus the `TSI Studio Core` plugin), in `wordpress/`. See [docs/WORDPRESS_BUILD.md](docs/WORDPRESS_BUILD.md) and [docs/SEO_GEO_AEO_PLAN.md](docs/SEO_GEO_AEO_PLAN.md).

Nothing here is deployed to the production domain. The live WordPress site changes only after the owner approves it.

## Stack

- TanStack Start (SSR) with TanStack Router, React 19 and TypeScript
- Vite 8, Tailwind CSS 4
- React Three Fiber / three.js for the Living Blueprint
- Vitest and Testing Library

## Getting started

Requires [Bun](https://bun.sh) 1.4 and Node 20+.

```sh
bun install --frozen-lockfile
bun run dev        # local dev server
bun run lint       # ESLint + Prettier
bun run typecheck  # tsc --noEmit
bun run test       # Vitest
bun run build      # production build (Cloudflare Worker target via Nitro)
bun run build:pages  # static, unindexed GitHub Pages preview under /TSI/ (dist/client)
bun run wp:zip       # WordPress plugin + child theme ZIPs (dist/wordpress)
```

Copy `.env.example` to `.env` only if you need the optional Lovable Cloud features. **Never commit `.env`.** The pages and the 3D Living Blueprint build without it.

## Project layout

| Path                   | Contents                                                                                                                                                                |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/routes/`          | Pages: home, studio, services (index + detail), projects (index + detail), process, journal (index + articles), contact, guide, privacy, terms, and `api/service-guide` |
| `src/content/`         | Editorial content: site details, 7 core services, 35 specialist briefs, 6 conceptual projects, 3 journal articles, process                                              |
| `src/components/site/` | Site components: header, footer, Living Blueprint, contact form, service guide                                                                                          |
| `src/lib/`             | Pure logic: enquiry validation (WhatsApp hand-off), blueprint options, service guide schema                                                                             |
| `src/test/`            | Unit and routing tests                                                                                                                                                  |
| `docs/`                | Technical audit and project documentation                                                                                                                               |

## Content rules

- Business details live in `src/content/site.ts`. Add only details the owner has confirmed.
- All imagery and projects are **conceptual**. Never present them as completed client work.
- No invented statistics, testimonials, awards, team sizes or prices.

## Continuous integration

`.github/workflows/ci.yml` runs lint, typecheck, tests and the production build on every pull request and on pushes to `main`. `.github/workflows/pages.yml` publishes the static preview from `main`.

## Documentation

- [Technical audit](docs/TECHNICAL_AUDIT.md): current state, blockers and plan.
- [GitHub Pages preview](docs/GITHUB_PAGES_PREVIEW.md): how the static preview is built and deployed.
