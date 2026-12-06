import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { projects } from "@/content/projects";
import { seo } from "@/content/site";
import { Breadcrumb, ConceptImage, TextLink } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const p = projects.find((project) => project.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: seo({
      title: `${loaderData?.name ?? "Design Study"} | The Studio Infinito`,
      description: loaderData?.focus ?? "Explore the studio's conceptual interior studies.",
    }),
  }),
  notFoundComponent: () => (
    <div className="container-site py-40">
      <h1 className="text-5xl mb-8">Study not found.</h1>
      <TextLink to="/projects">Explore Our Work</TextLink>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-40">
      This study could not be loaded. <Link to="/projects">Return to projects</Link>
    </div>
  ),
  component: ProjectDetail,
});
function ProjectDetail() {
  const p = Route.useLoaderData();
  return (
    <>
      <section className="container-site pt-36 lg:pt-44 pb-12">
        <Breadcrumb section="Projects" to="/projects" name={p.name} />
        <p className="eyebrow text-copper-deep mb-5">
          {p.conceptual ? "CONCEPTUAL DESIGN STUDY" : p.projectType}
        </p>
        <h1 className="text-5xl lg:text-7xl">{p.name}</h1>
        <p className="mt-6 text-muted-foreground max-w-xl">{p.focus}</p>
      </section>
      <div className="container-site">
        <ConceptImage
          image={p.image}
          priority
          className="aspect-[4/3] md:aspect-[16/9] rounded-lg"
        />
      </div>
      <section className="container-site section-y grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl">A study in possibilities.</h2>
          <p className="mt-5 text-muted-foreground">
            {p.conceptual
              ? "This is a conceptual exploration of space, material and atmosphere. It is not a completed client project and has no attributed location, client or area."
              : p.designChallenges}
          </p>
        </div>
        <dl className="text-sm space-y-4">
          <div className="border-b border-line pb-3 flex justify-between">
            <dt className="text-muted-foreground">Category</dt>
            <dd>{p.categories.join(" · ")}</dd>
          </div>
          {p.location && (
            <div>
              <dt>Location</dt>
              <dd>{p.location}</dd>
            </div>
          )}
          {p.area && (
            <div>
              <dt>Area</dt>
              <dd>{p.area}</dd>
            </div>
          )}
          {p.scope && (
            <div>
              <dt>Scope</dt>
              <dd>{p.scope.join(", ")}</dd>
            </div>
          )}
          {p.materials && (
            <div>
              <dt>Materials</dt>
              <dd>{p.materials.join(", ")}</dd>
            </div>
          )}
          {p.planningApproach && (
            <div>
              <dt>Planning Approach</dt>
              <dd>{p.planningApproach}</dd>
            </div>
          )}
          {p.execution && (
            <div>
              <dt>Execution</dt>
              <dd>{p.execution}</dd>
            </div>
          )}
        </dl>
        {[...(p.photographs ?? []), ...(p.drawings ?? []), ...(p.renders ?? [])].map((image, i) => (
          <ConceptImage key={`${image}-${i}`} image={image} className="aspect-[4/3] rounded-lg" />
        ))}
      </section>
      <ConsultationCTA />
    </>
  );
}
