# GitHub Pages preview

An interim, **unindexed** static preview at `https://sunnys7399-blip.github.io/TSI/`. It is for review only; the production site will be WordPress on `thestudioinfinito.com`.

## How it is built

`bun run build:pages` sets `GITHUB_PAGES=true`. In that mode `vite.config.ts`:

- sets the Vite base to `/TSI/` (TanStack Router derives its basepath from it);
- turns off the Nitro/Cloudflare server build;
- prerenders every route to `dist/client/<path>/index.html`: 10 pages, 42 services, 6 projects and 3 journal articles (61 in total), listed from the content modules;
- writes a client-rendered shell (`_shell.html`), which the script copies to `404.html`. GitHub Pages serves it for any unknown path, and the router shows the site's own not-found page.

`.github/workflows/pages.yml` runs this on every push to `main` (or manually) and deploys `dist/client`.

**One-time setup (owner):** repository Settings → Pages → Source: **GitHub Actions**.

## What differs from the Lovable build

| Feature               | Static preview                                                                                                                                                |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Service guide         | Deterministic, in-browser matching (`recommendServices` in `src/lib/service-guide.ts`). No server, no AI, nothing is sent until the visitor chooses WhatsApp. |
| Contact form          | Unchanged: validates, then opens a pre-filled WhatsApp message.                                                                                               |
| Living Blueprint (3D) | Unchanged; lazy-loaded React Three Fiber.                                                                                                                     |
| Images                | Read from `src/assets/images/studio-infinito-<name>.webp` when present; otherwise a palette placeholder with the same alt text.                               |
| `/api/service-guide`  | Not available (needs a server). The route and its server module stay in the source for the Lovable build.                                                     |

## Indexing

Every page carries `<meta name="robots" content="noindex, nofollow, noarchive">`. `robots.txt` disallows all, but GitHub serves `robots.txt` only from the account root, so the meta tag is what keeps the preview out of search results. There are no canonical URLs or sitemap in the preview.

## Adding the images

Place the 8 original files, with their original names, in `src/assets/images/`. The names are:

- `studio-infinito-hero.webp`
- `studio-infinito-residential.webp`
- `studio-infinito-office.webp`
- `studio-infinito-retail.webp`
- `studio-infinito-hospitality.webp`
- `studio-infinito-planning.webp`
- `studio-infinito-turnkey.webp`
- `studio-infinito-studio.webp`

The `src/assets/*.webp.asset.json` manifests record the Lovable asset IDs. Commit the files only once their use is confirmed.

## Local check

```sh
bun run build:pages
```

Then serve `dist/client` under `/TSI/`, with `404.html` as the fallback.
