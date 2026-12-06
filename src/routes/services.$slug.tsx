import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getService, relatedServices } from "@/content/services";
import { seo } from "@/content/site";
import { Breadcrumb, ConceptImage, TextLink } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => ({
    meta: seo({
      title: loaderData?.seoTitle ?? "Service Not Found | The Studio Infinito",
      description: loaderData?.seoDescription ?? "Explore the studio's interior design services.",
    }),
  }),
  notFoundComponent: () => (
    <div className="container-site py-40">
      <h1 className="text-5xl mb-8">Service not found.</h1>
      <TextLink to="/services">Explore All Services</TextLink>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-40">
      This service could not be loaded. <Link to="/services">Return to services</Link>
    </div>
  ),
  component: ServiceDetail,
});
function ServiceDetail() {
  const s = Route.useLoaderData();
  return (
    <>
      <section className="container-site pt-36 lg:pt-44 pb-20">
        <Breadcrumb section="Services" to="/services" name={s.title} />
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="eyebrow text-copper-deep mb-5">OUR EXPERTISE · {s.number}</p>
            <h1 className="text-5xl lg:text-7xl">{s.title}</h1>
            <p className="font-display text-2xl mt-6 text-copper-deep">{s.tagline}</p>
            <p className="mt-5 text-muted-foreground">{s.summary}</p>
            <Button asChild variant="architectural" size="lg" className="mt-8">
              <Link to="/contact">
                Discuss Your Project <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <ConceptImage image={s.image} priority className="aspect-[4/4.2] rounded-lg" />
        </div>
      </section>
      <section className="bg-muted section-y">
        <div className="container-site grid md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <p className="eyebrow text-copper-deep mb-5">THE APPROACH</p>
            <h2 className="text-4xl lg:text-5xl">
              Purpose before
              <br />
              <span className="italic">every detail.</span>
            </h2>
            <div className="mt-7 space-y-5 text-muted-foreground">
              {s.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-3xl mb-6">What We Can Plan Together</h2>
            <ul>
              {s.scope.map((item) => (
                <li key={item} className="border-b border-line py-4 text-sm flex gap-3">
                  <ArrowUpRight className="size-4 mt-1 text-copper-deep" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              The exact scope, deliverables and timeline are agreed for your project.
            </p>
          </div>
        </div>
      </section>
      <section className="container-site section-y">
        <p className="eyebrow text-copper-deep mb-5">WHAT WE CONSIDER</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {s.considerations.map((c, i) => (
            <div key={c.title} className="border-t border-line pt-6">
              <p className="font-display text-4xl text-copper-deep">0{i + 1}</p>
              <h2 className="text-3xl mt-5">{c.title}</h2>
              <p className="mt-4 text-sm text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-line pt-8">
          <h2 className="text-3xl mb-5">Related Expertise</h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {relatedServices(s.slug).map((other) => (
              <Link
                key={other.slug}
                to="/services/$slug"
                params={{ slug: other.slug }}
                className="text-sm text-copper-deep inline-flex gap-2 items-center"
              >
                {other.name}
                <ArrowUpRight className="size-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
