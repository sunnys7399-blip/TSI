import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { articles } from "@/content/journal";
import { PageIntro, JournalCard } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: seo({
      title: "The Design Journal | The Studio Infinito",
      description:
        "Ideas and practical guidance on space planning, materials and lighting for interiors that feel considered, personal and enduring.",
    }),
  }),
  component: Journal,
});
function Journal() {
  return (
    <>
      <PageIntro
        eyebrow="IDEAS & PERSPECTIVES"
        title="The Design Journal"
        description="Ideas, perspectives and practical guidance for creating spaces that feel considered, personal and enduring."
      />
      <section className="container-site grid md:grid-cols-3 gap-8 pb-24">
        {articles.map((a) => (
          <JournalCard key={a.slug} article={a} />
        ))}
      </section>
      <ConsultationCTA />
    </>
  );
}
