import { createFileRoute } from "@tanstack/react-router";
import { seo, site } from "@/content/site";
import { ConceptImage, PageIntro, SectionHeading } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: seo({
      title: "The Studio | Sunny Sobhani | The Studio Infinito",
      description:
        "Meet The Studio Infinito by Sunny Sobhani, an independent interior design and execution practice based in Ulhasnagar, serving Mumbai and nearby areas.",
    }),
  }),
  component: Studio,
});
function Studio() {
  return (
    <>
      <PageIntro
        eyebrow="THE STUDIO · BY SUNNY SOBHANI"
        title="Design with Intention. Spaces with Meaning."
        description="Thoughtful design, intelligent space planning and practical execution — brought together by one independent studio."
      />
      <div className="container-site pb-24 grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
        <ConceptImage image="studio" priority className="aspect-[4/4.5] rounded-lg" />
        <div>
          <p className="eyebrow text-copper-deep mb-5">OUR POINT OF VIEW</p>
          <h2 className="text-4xl lg:text-6xl">
            A space should feel
            <br />
            <span className="italic">naturally yours.</span>
          </h2>
          <div className="mt-7 space-y-5 text-muted-foreground">
            <p>
              A space becomes extraordinary when it responds naturally to the people who use it. We
              begin with their routines, their priorities and the way they want to feel in a room.
            </p>
            <p>
              At The Studio Infinito, we approach each project through the relationship between
              architecture, lifestyle, materials and everyday function. Creative thinking is
              grounded in practical understanding.
            </p>
            <p>
              Founded and led by Sunny Sobhani, the studio is an independent sole proprietorship
              based in Ulhasnagar. We work across homes, offices, commercial spaces and hospitality
              environments in Mumbai and the surrounding areas.
            </p>
          </div>
          <p className="mt-8 font-display text-3xl italic text-plum">
            “Designed not only to impress,
            <br />
            but to be lived and worked in.”
          </p>
        </div>
      </div>
      <section className="bg-muted section-y">
        <div className="container-site grid md:grid-cols-2 gap-12">
          <SectionHeading eyebrow="PEOPLE & PRACTICE">
            Thoughtful Design.
            <br />
            Practical Understanding.
          </SectionHeading>
          <div>
            <p className="text-muted-foreground">
              The studio works with approximately 26 team members and associates covering site
              engineering and on-ground execution capabilities. Careful coordination between
              planning and implementation is central to our work.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-6">
              {[
                "Space Planning",
                "Material Understanding",
                "Technical Coordination",
                "Site Execution",
                "Attention to Detail",
              ].map((t, i) => (
                <div key={t} className="border-t border-line pt-4">
                  <span className="text-xs text-copper-deep">0{i + 1}</span>
                  <h3 className="text-2xl mt-2">{t}</h3>
                </div>
              ))}
            </div>
            <p className="mt-9 text-sm text-muted-foreground">
              Our studio is at {site.addressLines.join(" ")} Mumbai, Thane and Navi Mumbai are
              service markets, not additional office locations.
            </p>
          </div>
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
