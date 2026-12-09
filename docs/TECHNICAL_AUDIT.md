# Technical audit — 6 December 2026

Scope: the Lovable export (`089a3808-177c-4967-b0b3-f256c997e6fa (1).zip`, 142 files) imported into `sunnys7399-blip/TSI`. Every finding below was checked against the code or a command run on this date.

## 1. Repository state

- `main` on GitHub holds only the initial commit (`README.md`).
- The source is imported on `feature/import-website-source` for review through a pull request.
- A local-only import commit (`dd2c94b`) had included `.env`. It was **never pushed**. The branch was rebuilt without it:
  - `.env` is now ignored;
  - `.env.example` lists variable names only.
- The source documents the master prompt mentions (`CLAUDE_START_HERE.txt`, `docs/ROADMAP.md`, `docs/GITHUB_PAGES_PREVIEW.md`, `docs/WORDPRESS_ELEMENTOR_FREE.md`, `docs/SEO_GEO_AEO_PLAN.md`, `docs/ASSET_AND_SECURITY_AUDIT.md`) are **not in either exported ZIP**. This audit replaces the asset/security audit. The others will be written as each phase starts.
- Lovable was never linked to this repository (`roadmap.md`), so pushes here do not sync back to Lovable.

## 2. Build health

| Check                           | Before                                     | After this branch                             |
| ------------------------------- | ------------------------------------------ | --------------------------------------------- |
| `bun install --frozen-lockfile` | passes                                     | passes                                        |
| Lint (ESLint + Prettier)        | 4,457 errors (formatting only), 6 warnings | **0 errors**, 6 warnings (fast-refresh hints) |
| Typecheck (`tsc --noEmit`)      | 1 error: `BlueprintScene.tsx` TS2556       | **clean**                                     |
| Tests (Vitest)                  | 13/13 in 5 files                           | 13/13                                         |
| Production build                | passes (Cloudflare Worker via Nitro)       | passes                                        |

Fixes on this branch:

- formatting only, no behaviour change;
- line endings pinned to LF through `.gitattributes`;
- the camera-reset type error;
- CI added.

## 3. Architecture

- **Framework:** TanStack Start SSR. The build target is a Cloudflare Worker, set by `@lovable.dev/vite-tanstack-config` with Nitro.
- **Pages:** home, studio, services index and detail, projects index and detail, process, journal index and articles, contact, guide, privacy and terms.
- **Content:** typed modules in `src/content/`:
  - 7 core services;
  - 35 authored specialist briefs;
  - 6 projects, all flagged `conceptual: true`;
  - 3 journal articles;
  - process steps.
- **3D:** `LivingBlueprint.tsx` and `BlueprintScene.tsx` (React Three Fiber with OrbitControls), with view, zoom and reset controls.
- **Contact:**
  - The form validates input with `src/lib/enquiry.ts`, then opens a pre-filled WhatsApp message to +91 93200 03358.
  - It does not store or email enquiries, and says so.

## 4. Findings and blockers

| #   | Severity                       | Finding                                                                                                                                                                                                                                                                                     | Plan                                                                                                                                                                                                                  |
| --- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Blocker**                    | The 8 images (hero, residential, office, retail, hospitality, planning, turnkey, studio) exist only as `.webp.asset.json` manifests pointing to Lovable storage (`/__l5e/assets-v1/…`). The image files are not in the export, and their source/licence isn't recorded beyond "conceptual". | The owner supplies the files (Lovable project → download) with confirmation they may be used. **Interim:** images load from `src/assets/images/` when present; until then a palette placeholder keeps layouts intact. |
| 2   | **Blocker for static hosting** | The AI service guide (`/api/service-guide`) is a server route calling `@lovable.dev/ai-gateway` with `LOVABLE_API_KEY`. GitHub Pages can't run it.                                                                                                                                          | **Done:** the guide UI now uses a deterministic in-browser recommender (`recommendServices`); WhatsApp hand-off kept. The server route remains for the Lovable build.                                                 |
| 3   | High                           | The AI guide's instructions state "approximately 26-person team". The live WordPress site removed this figure as unverified.                                                                                                                                                                | Remove it from the guide's facts until the owner verifies it.                                                                                                                                                         |
| 4   | High                           | The build is SSR-only for a Cloudflare Worker. GitHub Pages needs prerendered static HTML under the `/TSI/` base path.                                                                                                                                                                      | **Done:** `bun run build:pages` prerenders all 61 routes under `/TSI/` with a `404.html` shell. See `docs/GITHUB_PAGES_PREVIEW.md`.                                                                                   |
| 5   | Medium                         | Supabase client and auth middleware are bundled (about 640 KB of server libraries), but no page reads data from Supabase.                                                                                                                                                                   | Confirm, then remove from the static/WordPress deliverables.                                                                                                                                                          |
| 6   | Medium                         | Lovable-specific code: `lovable-error-reporting.ts`, `@lovable.dev/vite-tanstack-config`, `.lovable/`, generated AI-gateway types.                                                                                                                                                          | Keep while the source must still build; replace in the independent deliverables.                                                                                                                                      |
| 7   | Medium (SEO)                   | No canonical URLs. Every page is `noindex, nofollow, noarchive`, and `robots.txt` disallows all. That is right for the preview; production needs approved settings.                                                                                                                         | Keep the preview unindexed. Add canonicals, sitemap and structured data with the production domain at launch.                                                                                                         |
| 8   | Medium                         | Google Fonts loaded from Google's servers.                                                                                                                                                                                                                                                  | Self-host Cormorant Garamond and Inter (OFL) for privacy and performance.                                                                                                                                             |
| 9   | Low                            | Six fast-refresh lint warnings (route files export non-components).                                                                                                                                                                                                                         | Harmless; can be split later.                                                                                                                                                                                         |
| 10  | Info                           | `@react-three/fiber` is the largest bundle (~2.2 MB server, ~450 KB gzip).                                                                                                                                                                                                                  | It already lazy-loads near the viewport; keep checking size.                                                                                                                                                          |

## 5. Plan (order of work)

1. ✅ Clean repository, build passing, CI.
2. ✅ (pending owner enablement) **GitHub Pages preview** at `https://sunnys7399-blip.github.io/TSI/`:
   - static prerender with the `/TSI/` base path;
   - a deterministic service guide;
   - kept unindexed;
   - every route verified.
3. Images: obtain the owned files (blocker 1).
4. Content, service pages, 3D and responsive improvements.
5. WordPress: Hello Elementor child theme plus the `TSI Studio Core` plugin (CPTs, Elementor Free widgets, Living Blueprint bundle, secure enquiries). Test on staging first.
6. Production launch **only after owner approval**.

## 6. Needs the owner

- The 8 original image files, and confirmation that we may use them.
- GitHub: enable Pages in repository Settings, or authorise `gh`. The `gh` CLI isn't signed in, so pull requests must be opened in the browser.
- Verification of the "~26 people" team figure, or approval to remove it.
- The business email to publish, if any.
