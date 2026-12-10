# WordPress build: Hello Elementor child theme + TSI Studio Core plugin

The React (Lovable) site stays the design and content source. The WordPress build turns that
design into a theme and a plugin. The owner can then edit pages in Elementor (Free) or the
block editor, without a developer and without a single uneditable HTML block.

Nothing in this folder is deployed. Staging (`staging.thestudioinfinito.com`) comes first. The
production site changes only after the owner approves.

## What goes where, and why

| Piece            | Location                              | Responsibility                                                                                                 |
| ---------------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Parent theme     | Hello Elementor (wordpress.org, free) | Minimal, fast base that Elementor is designed for.                                                             |
| Child theme      | `wordpress/themes/tsi-hello-child`    | Brand tokens, fonts, header, footer and the mobile consultation bar.                                           |
| Plugin           | `wordpress/plugins/tsi-studio-core`   | Content types, templates, Elementor widgets, shortcodes, enquiry form, 3D Blueprint, SEO, schema and llms.txt. |
| Blueprint source | `wordpress/blueprint`                 | Vite entry that compiles the React Living Blueprint into the plugin.                                           |

**Why a plugin plus a thin child theme.** Content (services, design studies, journal) must
survive a theme change. If it lived in the theme, switching themes would hide every service
page. The theme only handles presentation, so it can be replaced safely.

**Why Hello Elementor rather than a custom theme.** Elementor recommends it. It adds almost no
CSS of its own, so the brand styles apply without fighting a parent design.

**Why Elementor Free works.** Elementor Free has no Theme Builder, so it cannot design headers,
footers or single/archive templates. The child theme provides the header and footer. The
plugin provides single and archive templates for its content types. Every template calls
`the_content()`, so a service page can still be redesigned in Elementor, and the template keeps
the breadcrumb, title and related services around it.

## Content model

| Content                 | Type                                         | URL                                             |
| ----------------------- | -------------------------------------------- | ----------------------------------------------- |
| 42 services in 4 groups | `tsi_service` + taxonomy `tsi_service_group` | `/services/<slug>/`, `/services/group/<group>/` |
| 6 design studies        | `tsi_project` (labelled "Design studies")    | `/projects/<slug>/`                             |
| 3 journal articles      | `tsi_journal`                                | `/journal/<slug>/`                              |
| Home, Process, Contact  | pages                                        | `/`, `/process/`, `/contact/`                   |

The service slugs match the React site, so existing links and the service guide keep working.

Content comes from `src/content` through `bun run wp:content`, which writes
`wordpress/plugins/tsi-studio-core/data/content.json`. The first import runs automatically on
the first request after activation, because hosting panels activate plugins without an admin
visit. It is guarded by a lock option, so two simultaneous requests cannot import twice. It
sets the Home page as the front page only when the site still shows its blog there.
**Tools → TSI content import** runs it again on demand:

- Existing posts are **skipped**, so the owner's edits are never overwritten unless "update"
  is ticked.
- The import needs the `manage_options` capability and a nonce.
- Text is escaped as it enters post content.
- Posts are built as normal Gutenberg blocks, so they stay editable.

Design studies keep `_tsi_conceptual = true`, and every design-study page shows "Conceptual
design study. This is not a photograph of completed client work." The footer repeats this.
This follows the rule that AI and concept imagery must never pass as real client work.

## Building blocks the owner can place

Each block exists as both an Elementor widget (panel category "The Studio Infinito") and a
shortcode for the block editor. Both call the same PHP renderer, so they look identical.

| Widget                      | Shortcode                                         | Notes                                                   |
| --------------------------- | ------------------------------------------------- | ------------------------------------------------------- |
| TSI Services                | `[tsi_services group="" featured="1" limit="12"]` | Cards from the service posts, so edits show everywhere. |
| TSI Living Blueprint (3D)   | `[tsi_living_blueprint]`                          | See below.                                              |
| TSI Process                 | `[tsi_process]`                                   | The five studio stages.                                 |
| TSI Enquiry form            | `[tsi_enquiry_form]`                              | See below.                                              |
| TSI WhatsApp call to action | `[tsi_cta label="…"]`                             | WhatsApp plus phone.                                    |
| (shortcode only)            | `[tsi_projects limit="3"]`                        | Latest design studies, with the conceptual notice.      |
| (shortcode only)            | `[tsi_journal limit="3"]`                         | Latest journal articles.                                |

The imported Home page follows the React home page section by section: hero, studio, expertise,
Living Blueprint, design studies, process, strength, commitment, journal, call to action and
enquiry. It uses ordinary Group, Columns, Heading, Paragraph and Buttons blocks with `tsi-*`
classes, so every line stays editable. The unverified team size is left out.

A theme can override any plugin template by copying it to `tsi-studio-core/<file>` in the
child theme.

## Living Blueprint (3D)

`bun run wp:blueprint` compiles the unchanged React component (`LivingBlueprint` and
`BlueprintScene`) into `assets/blueprint/` as an ES module:

- **Loaded only where used.** The shortcode enqueues it with `wp_enqueue_script_module`, which
  classic themes print in the footer.
- **Lazy, like the React site.** The roughly 950 kB Three.js chunk loads only when the section
  nears the viewport. The scene renders on demand, not every frame.
- **Shadow DOM isolation.** The section renders inside a shadow root, so the React site's
  Tailwind reset cannot restyle the WordPress page, and theme CSS cannot break the section.
  This was verified on a test page where a hostile `button { background: red !important }`
  rule stayed outside the section.
- **One palette.** At mount, the theme's `--tsi-color-*` tokens override the section's
  defaults and are copied to the variables the 3D scene reads. Changing a colour in
  `site.css` therefore changes the HTML and the WebGL scene together.
- **One copy of React.** WordPress loads the entry as `blueprint.js?ver=…`. The entry is a
  one-line loader. The app lives in hashed chunks that every chunk imports by the same URL, so the
  version query cannot load React twice. (When the app sat in the entry, the 3D chunk imported
  it again without the query, and the scene never mounted.) `mount.tsx` exports `mountAll()`
  because `package.json` declares `"sideEffects": false`, which removes bare top-level calls.
- **Fallbacks.** Without JavaScript, or if the bundle has not been built, the section shows a
  one-sentence description.

The built bundle is not committed (`.gitignore`). `bun run wp:zip` builds it into the plugin
ZIP.

## Enquiry form: no stored personal data

`[tsi_enquiry_form]` copies the React form's validation rules and message format
(`src/lib/enquiry.ts`). Submitting opens a pre-filled WhatsApp message that the visitor sends
themselves. Nothing is posted to WordPress, so:

- no personal data is stored on the server and there is no database table to secure;
- there is no submission endpoint for spam bots to attack, so no CAPTCHA plugin is needed;
- the consent checkbox and privacy link match the React site.

If the owner later wants email delivery, it needs a server endpoint with a nonce, a rate
limit, a honeypot and SMTP. That is a separate change.

## SEO, AEO and GEO

See [`SEO_GEO_AEO_PLAN.md`](SEO_GEO_AEO_PLAN.md).

## Build and install

```sh
bun install
bun run wp:zip   # content export + blueprint bundle + ZIPs
```

The command writes `dist/wordpress/tsi-studio-core-<version>.zip` and
`dist/wordpress/tsi-hello-child-<version>.zip`.

On staging:

1. Install and activate **Elementor** and **Hello Elementor** from wordpress.org (free).
2. Upload and activate the **tsi-hello-child** theme ZIP (Appearance → Themes → Add New → Upload).
3. Upload and activate the **tsi-studio-core** plugin ZIP.
4. Run **Tools → TSI content import** and tick "Use the imported Home page as the front page".
5. **Settings → Permalinks → Save**, so the `/services/` and `/llms.txt` routes register.
6. Optional: create a menu under Appearance → Menus and assign it to "Header". Until then, the
   header lists only pages that exist.

**Settings → Reading → Pre-launch protection** is on by default. While it is on, every page
sends `noindex, nofollow` and `/llms.txt` returns 404. Untick it only when the owner approves
the launch.

**Cache busting:** bump `Version` in `tsi-studio-core.php` / `TSI_CORE_VERSION` and in the
theme's `style.css` / `TSI_THEME_VERSION` on every release, then purge the Hostinger cache.

## Security checklist

- All output is escaped (`esc_html`, `esc_attr`, `esc_url`). JSON-LD uses `JSON_HEX_TAG`.
- The importer checks `manage_options` and `check_admin_referer`.
- Settings use `register_setting` with a sanitize callback. Meta is registered with
  `sanitize_text_field` and requires `edit_posts`.
- There are no public endpoints. The plugin stores no personal data.
- No secrets live in the code. Only the business's public phone number and address appear.

## Pages, legal and privacy (phase 2)

See [WORDPRESS_PHASE2_PLAN.md](WORDPRESS_PHASE2_PLAN.md) for the decisions behind these.

- The importer also creates **Studio**, **FAQ**, **Privacy Policy** and **Terms of Use**
  (`includes/pages.php`). It sets the Privacy Policy as WordPress's privacy page, which the
  footer and the enquiry form's consent link use.
- The FAQ page uses core Details blocks. `FAQPage` JSON-LD is built from those blocks, so editing
  a question updates the schema.
- Design studies carry the label "Design concept": they are not presented as completed client
  work. The site never says how images were made.
- Fonts are self-hosted in the theme (`assets/fonts`, SIL OFL licences included). Elementor's
  Google Fonts are switched off. The site sets no visitor cookies and loads no third-party
  scripts, which is what the Privacy Policy states. Keep it that way, or update the policy.
- The eight site images ship in the plugin (`assets/images`, copied from the published Lovable
  site). The importer adds each to the Media Library once (IDs kept in the `tsi_core_image_ids`
  option), with the alt text from `src/content/images.ts`, and sets featured images on services,
  projects and journal posts unless the owner already chose one. Service directory cards stay
  text-only; only the featured services show images, so the same photos do not repeat.
- `--tsi-gutter` (theme `site.css`) is the single left/right edge for the header, page content
  and full-width bands.

## Known limits

- **Legal review.** The Privacy Policy and Terms of Use are drafts. An Indian advocate should
  review them before launch.
- **Elementor editor preview.** The 3D Blueprint widget shows an empty dark panel in the
  editor. It renders on the published page.
