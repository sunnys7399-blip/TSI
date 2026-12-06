import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { getArticle } from "@/content/journal";
import { seo } from "@/content/site";
import { Breadcrumb, ConceptImage, TextLink } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const a = getArticle(params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) => ({
    meta: seo({
      title: `${loaderData?.title ?? "Article Not Found"} | The Studio Infinito`,
      description: loaderData?.description ?? "Read the studio's design journal.",
      type: "article",
    }),
  }),
  notFoundComponent: () => (
    <div className="container-site py-40">
      <h1 className="text-5xl mb-8">Article not found.</h1>
      <TextLink to="/journal">Explore the Journal</TextLink>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-40">
      This article could not be loaded. <Link to="/journal">Return to the journal</Link>
    </div>
  ),
  component: ArticlePage,
});
function ArticlePage() {
  const a = Route.useLoaderData();
  return (
    <>
      <article>
        <header className="container-site pt-36 lg:pt-44 pb-12">
          <Breadcrumb section="Journal" to="/journal" name={a.title} />
          <p className="eyebrow text-copper-deep mb-5">{a.category}</p>
          <h1 className="text-5xl lg:text-7xl max-w-5xl">{a.title}</h1>
          <p className="mt-6 text-muted-foreground max-w-2xl">{a.description}</p>
        </header>
        <div className="container-site">
          <ConceptImage
            image={a.image}
            priority
            className="aspect-[4/3] md:aspect-[16/7] rounded-lg"
          />
        </div>
        <div className="max-w-3xl mx-auto px-5 py-16 lg:py-24 space-y-12">
          {a.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-3xl sm:text-4xl mb-5">{s.heading}</h2>
              <div className="text-muted-foreground space-y-5 leading-relaxed">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <TextLink to="/journal">Back to the Journal</TextLink>
        </div>
      </article>
      <ConsultationCTA />
    </>
  );
}
