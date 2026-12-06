import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { processStages } from "@/content/process";
import { ConceptImage, PageIntro } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/process")({
  head: () => ({
    meta: seo({
      title: "Our Design & Execution Process | The Studio Infinito",
      description:
        "From discovery and concept to detailed design, coordinated execution and handover: a clear, considered journey with The Studio Infinito.",
    }),
  }),
  component: Process,
});
function Process() {
  return (
    <>
      <PageIntro
        eyebrow="HOW WE WORK"
        title="A Seamless Journey from Vision to Reality."
        description="A successful space emerges from a clear understanding of requirements, thoughtful decisions and careful coordination. Our process brings structure to every stage."
      />
      <div className="container-site">
        <ConceptImage image="planning" priority className="aspect-[16/7] rounded-lg" />
      </div>
      <section className="container-site section-y">
        {processStages.map((s) => (
          <div
            key={s.number}
            className="grid md:grid-cols-[0.3fr_0.8fr_1fr] gap-6 md:gap-12 border-t border-line py-10 reveal"
          >
            <p className="font-display text-6xl text-copper-deep">{s.number}</p>
            <div>
              <h2 className="text-4xl">{s.title}</h2>
              <p className="mt-5 text-sm text-muted-foreground">{s.summary}</p>
            </div>
            <ul className="space-y-4 text-sm text-muted-foreground">
              {s.details.map((d) => (
                <li key={d} className="border-b border-line pb-4">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <ConsultationCTA />
    </>
  );
}
