# WordPress phase 2 plan: complete site, legal pages, polish

Owner request (10 Dec 2026): make the site a first-class experience for an interior design
studio, add a privacy policy, terms and other missing pages, and avoid any mention of AI.

## Decisions

- **No "AI" wording on the site.** Design studies keep a neutral label, "Design concept". It
  says what the image is without saying how it was made. They are never presented as photographs of
  completed client work, because that would be a misleading advertisement under the Consumer
  Protection Act, 2019.
- **Terms of Use** are written in formal legal drafting (definitions, numbered clauses), as is
  normal for website terms.
- **Privacy Policy** is written in clear, plain language. The Digital Personal Data Protection
  Act, 2023 and its Rules require that a privacy notice be clear and plain. It describes only what
  the site really does.
- Both legal pages need review by an Indian advocate before launch. They are drafts, not legal
  advice.
- The pre-launch noindex stays on until the owner approves the launch.

## Build list

| #   | Item                                                                                                                                                     | Where                  |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| 1   | Studio page, ported from `src/routes/studio.tsx` without the unverified team size                                                                        | importer               |
| 2   | FAQ page from facts already on the site (service area, process, enquiry, fees agreed per project), with `FAQPage` JSON-LD                                | importer, `[tsi_faq]`  |
| 3   | Privacy Policy (DPDP Act 2023), set as the WordPress privacy page so the footer links it                                                                 | importer               |
| 4   | Terms of Use (formal), linked in the footer                                                                                                              | importer, theme footer |
| 5   | Richer Contact page: studio address, phone, WhatsApp, directions link; opening hours left out (not verified)                                             | importer               |
| 6   | Self-hosted fonts (Cormorant Garamond, Inter; SIL OFL), no Google Fonts request; Elementor's unused Roboto fonts switched off                            | theme                  |
| 7   | Branded 404 page                                                                                                                                         | theme                  |
| 8   | Subtle scroll reveal for sections (off for `prefers-reduced-motion`), refined card hover, focus states                                                   | theme, plugin CSS      |
| 9   | `/llms.txt` served without the trailing-slash redirect                                                                                                   | plugin                 |
| 10  | "Design concept" label replaces "Conceptual design study" wording                                                                                        | plugin                 |
| 11  | Deactivate Hostinger Reach (unused email-marketing plugin that loads a third-party script on every page), so the privacy policy can stay simple and true | site                   |
| 12  | Header menu: Studio, Services, Projects, Process, Journal, FAQ, Contact                                                                                  | theme fallback menu    |

## Needs the owner

- **Images.** The eight site images exist only on Lovable's servers (manifests in
  `src/assets/*.asset.json`). With the owner's permission they can be downloaded and added to
  the plugin; until then cards stay text-only.
- **Team size, business email, opening hours.** Not shown until confirmed.
- **Legal review** of the two legal pages.

## Verification

`php -l`, lint, typecheck, Prettier, `wp:zip`; deploy to thestudioinfinito.com; check every
route for 200, noindex, one H1, no PHP notices; check mobile and desktop; confirm no request to
fonts.googleapis.com.
