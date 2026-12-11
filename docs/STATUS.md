# Infinity Atelier V8: status

Branch `feature/infinity-atelier-v8` (from `feature/wordpress-build`). Staging: thestudioinfinito.com,
pre-launch, `noindex` site-wide. Nothing is public until the owner approves.

## Milestones

| Milestone | State | Notes |
|---|---|---|
| M0 Audit | Done | Repo, Lovable source, live WordPress and V8 pack reviewed; this file, DECISIONS.md, ISSUES.md. |
| M1 Design system + homepage | On staging, verified | Black/Plum/Wine/Mist/White tokens, Cormorant Garamond + Montserrat, new header, overlay menu, footer; five-chapter homepage from editable blocks. |
| M2 Shared 3D engine | Homepage scene working | `wordpress/scene-engine/` (vanilla Three.js), lazy loader, scroll camera, two hotspots, three material suites, five room tones, poster fallback, opt-in under reduced motion / Save-Data. |
| M3 Service CPT, importer, first pages | On staging, verified | All 42 service pages rebuilt from `content/v8/services/*.md` (internal sections dropped), per-page `_tsi_index_state` (all `noindex`), hubs at `/services/{group}/`, REST `tsi/v1/scenes/{slug}`, `material-suites`, `health`. |
| M4 42 service pages with distinct 3D | Not started | `families.ts` is a placeholder: service hosts keep their poster. |
| M5 Projects, journal, forms | Not started | Enquiry still opens WhatsApp; nothing is stored. |
| M6 SEO, security, a11y, performance | Partial (from 0.3/0.4) | Schema, llms.txt, noindex, skip link, focus styles. |
| M7 ZIPs, handover, rollback | Partial | `bun run wp:zip` builds both packages. |

## Working

- Staging runs theme `tsi-hello-child` 0.5.1 and plugin `tsi-studio-core` 0.6.0 (deployed 2026-12-11), still `noindex, nofollow`.
- M3 live checks: 42/42 service URLs return 200 with one H1, `noindex`, the 3D concept section, the FAQ and a
  `/contact/?service={slug}` CTA; hubs list 10 + 10 + 8 + 14 services; `/services/group/{slug}/` redirects (301);
  REST health/scenes/material-suites return 200, unknown scene 404; no console errors on service pages.
- Live checks at 676 px and 375 px: 3D scene `ready`, 42 service links in the expertise index, header stays
  transparent over dark chapters, no console errors, no horizontal overflow; Process page renders the Living Blueprint.
- Fixed after staging tests: the sticky scene overlapped the Expertise section; the mobile wordmark ran into the enquiry button.
- Scene engine: loader 1.5 KB gzip; Three.js + home scene 145 KB gzip, loaded only near the viewport.
- Verified in a local harness (`wordpress/scene-engine/preview.html`) at 1024 px and 375 px:
  scroll path, hotspot framing, suite switching (textures, roughness, metal, light colour), tones,
  3D toggle, no console errors, no horizontal overflow, DPR capped at 1.5 on small screens.

## Not yet verified

- WebGL-unavailable and reduced-motion paths in a real browser (code paths exist; see ISSUES.md).
- Real-GPU visual check: headless/software WebGL under-renders metal and emissive light.

## Capability matrix

| Capability | Used for | State |
|---|---|---|
| Git + GitHub CLI | Branch, commits, PRs | Available |
| Bun + Vite | Scene, blueprint and content builds; ZIPs | Available |
| PHP CLI | `php -l` on every PHP file | Available |
| Claude in-app browser | Local harness screenshots, desktop + mobile | Available |
| Hostinger connector | File upload + theme/plugin deploy | Available (upload links expire; regenerate per deploy) |
| Novamira (WordPress MCP) | `execute-php` for imports, checks | Intermittent connection |
| Context7 | Three.js API checks | Available |
| Skills: frontend-design, building-wordpress-3d-themes, hostinger deploy | Design direction, 3D/WP lessons, deploy steps | Used |
| Elementor Pro / Bricks | Optional builder support | Not installed; nothing depends on them |

## Owner approvals still needed

Logo files, exact brand colour values, public email address, team wording, the studio quote,
brand/legal clearance before indexing, and every real project, testimonial or award.
