import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seo } from "@/content/site";
import { coreServices, serviceDirectory, directoryServiceSlug } from "@/content/services";
import { PageIntro, ServiceCard, SectionHeading } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/services/")({
  validateSearch: (s: Record<string, unknown>): { category?: string } =>
    typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => ({
    meta: seo({
      title: "Interior Design Services in Mumbai | The Studio Infinito",
      description:
        "Explore residential, office, commercial, hospitality, space planning, furniture selection and turnkey execution services from The Studio Infinito.",
    }),
  }),
  component: Services,
});
function Services() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = serviceDirectory.some((c) => c.id === category) ? category : "all";
  return (
    <>
      <PageIntro
        eyebrow="OUR EXPERTISE"
        title="Considered design. Complete possibilities."
        description="From the earliest planning decisions to detailed design, material selection and coordinated execution, our services are shaped around the needs of your space."
      />
      <section className="container-site pb-24">
        <div className="flex flex-col sm:flex-row gap-5 sm:items-center justify-between border-y border-line py-6 mb-10">
          <div>
            <h2 className="text-3xl">Not sure where to begin?</h2>
            <p className="text-sm text-muted-foreground mt-2">
              Start with your space. Find the right expertise.
            </p>
          </div>
          <Button asChild variant="architectural" size="lg">
            <Link to="/guide">
              Find My Service <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {coreServices.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
      <section className="bg-muted section-y">
        <div className="container-site">
          <SectionHeading
            eyebrow="42 SERVICES · FOUR DISCIPLINES"
            description="Explore the full breadth of our design and execution services. The precise scope is discussed and agreed for each project."
          >
            Every Detail, Considered.
          </SectionHeading>
          <div
            role="group"
            aria-label="Filter service directory"
            className="flex flex-wrap gap-2 mt-10 mb-10"
          >
            <Button
              variant="tab"
              aria-pressed={selected === "all"}
              onClick={() => navigate({ search: {} })}
            >
              All Services
            </Button>
            {serviceDirectory.map((c) => (
              <Button
                key={c.id}
                variant="tab"
                aria-pressed={selected === c.id}
                className="whitespace-normal h-auto min-h-9 py-2"
                onClick={() => navigate({ search: { category: c.id } })}
              >
                {c.label}
              </Button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {serviceDirectory
              .filter((c) => selected === "all" || selected === c.id)
              .map((c) => (
                <div key={c.id}>
                  <h3 className="text-3xl border-b border-line pb-4 mb-2">{c.label}</h3>
                  <ul>
                    {c.items.map((item) => (
                      <li key={item} className="border-b border-line/70">
                        <Link
                          to="/services/$slug"
                          params={{ slug: directoryServiceSlug(item) }}
                          className="flex items-center justify-between gap-4 text-sm py-3 hover:text-copper-deep"
                        >
                          {item}
                          <ArrowUpRight className="size-3.5 shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
