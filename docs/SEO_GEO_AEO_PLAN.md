# SEO, AEO and GEO plan

Goal: make The Studio Infinito easy to find, understand and cite. That means search engines
(SEO), answer boxes and voice assistants (AEO), and AI assistants that summarise or recommend
studios (GEO).

The plan makes **no ranking or citation promises**. Search engines and AI systems decide
independently. This work removes obstacles and states verified facts clearly. Nothing is
invented: no reviews, ratings, prices, team size, project counts or publication dates.

## Implemented in TSI Studio Core

| Area                    | What                                                                                                                                                                                                                                   | Why                                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Pre-launch protection   | `noindex, nofollow` on every page and `/llms.txt` disabled until the owner unticks Settings → Reading → Pre-launch protection.                                                                                                         | Staging must not compete with, or leak ahead of, the live site.                                             |
| Titles and descriptions | Per-service SEO title and description from the content export (`_tsi_seo_title`, `_tsi_seo_description`), editable per post.                                                                                                           | Each of the 42 services targets its own query, e.g. "modular kitchen design" vs "office interior design".   |
| Open Graph / Twitter    | Title, description, type, URL and image.                                                                                                                                                                                               | Links shared on WhatsApp and social media show a proper preview, which matters for a WhatsApp-led business. |
| Local business schema   | `HomeAndConstructionBusiness` with the verified name, founder, phone, address (Ulhasnagar 421002) and areas served (Mumbai, Ulhasnagar, Thane, Navi Mumbai). The full offer list appears only on the home page and the services index. | Local intent ("interior designer near Thane") depends on consistent name, address and phone (NAP) data.     |
| Service schema          | A `Service` node on each service page, with `provider` pointing to the business `@id`.                                                                                                                                                 | Helps engines connect each service page to the studio and its area.                                         |
| Article schema          | Headline, description, author (the founder) and publisher. There is no `datePublished` until real dates exist.                                                                                                                         | Supports author signals (E-E-A-T) without inventing dates.                                                  |
| Breadcrumbs             | Visible breadcrumb navigation plus `BreadcrumbList` schema.                                                                                                                                                                            | Clear site hierarchy for crawlers and users.                                                                |
| `llms.txt`              | `/llms.txt` lists verified facts, every service with a summary, the journal, and the note that projects are conceptual studies.                                                                                                        | A plain-text summary an AI assistant can read accurately (GEO).                                             |
| Plugin coexistence      | If Yoast, Rank Math, AIOSEO or SEOPress is active, the plugin stops printing titles, meta tags, WebSite and BreadcrumbList.                                                                                                            | Avoids duplicate tags. The business and Service nodes stay, because those plugins do not model them.        |
| Answer-ready copy       | Service pages put the summary first, then "What the service covers" as a list, then "What we consider" as question-like headings.                                                                                                      | Answer engines extract short, well-structured passages.                                                     |

## Owner actions (cannot be done in code)

1. **Google Business Profile.** Claim or verify it with exactly the same name, address and
   phone as the site. This is the strongest local signal.
2. **Search Console and Bing Webmaster Tools.** Verify the domain after launch and submit
   `/wp-sitemap.xml`. WordPress core generates the sitemap. An SEO plugin replaces it if
   installed.
3. **Real proof.** When completed projects can be photographed with client permission, add
   them as non-conceptual case studies. Do the same for genuine client reviews. Do not add
   placeholder reviews.
4. **Business email** on the domain, added to the site and the Business Profile.
5. **Confirm or remove the "~26-person team" figure** on the React site before it is reused.

## Recommended next steps (after staging review)

- Install one SEO plugin (Rank Math or Yoast, free) if the owner wants per-page snippet
  previews. The plugin then hands titles and meta tags over automatically.
- Self-host the fonts and add real images in WebP with descriptive alt text, labelled as
  conceptual where they are.
- Add FAQ blocks on key services only with questions the studio really gets. FAQPage schema
  only for those.
- Run Lighthouse and Core Web Vitals on staging, then again after launch.
