import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { seo } from "@/content/site";
import { projects, projectCategories } from "@/content/projects";
import { PageIntro, ProjectCard } from "@/components/site/Elements";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
export const Route = createFileRoute("/projects/")({
  validateSearch: (s: Record<string, unknown>): { category?: string } =>
    typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => ({
    meta: seo({
      title: "Design Studies & Projects | The Studio Infinito",
      description:
        "Explore conceptual interior design studies across homes, offices, retail and hospitality. Verified completed projects will be added as their assets become available.",
    }),
  }),
  component: Projects,
});
function Projects() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const selected = projectCategories.find((c) => c === category);
  const filtered = projects.filter((p) => !selected || p.categories.includes(selected));
  return (
    <>
      <PageIntro
        eyebrow="OUR WORK"
        title="Spaces with a Story to Tell."
        description="Every space begins with a different ambition: openness and light, privacy and efficiency, or a distinct brand expression. These conceptual studies explore those possibilities."
      />
      <section className="container-site pb-24">
        <p className="text-sm text-muted-foreground border-l-2 border-copper pl-4 mb-9 max-w-2xl">
          The images below are conceptual design studies, not photographs of completed projects.
          Real project details will be shared only with verified assets.
        </p>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 mb-12">
          <Button variant="tab" aria-pressed={!selected} onClick={() => navigate({ search: {} })}>
            All Spaces
          </Button>
          {projectCategories.map((c) => (
            <Button
              key={c}
              variant="tab"
              aria-pressed={selected === c}
              onClick={() => navigate({ search: { category: c } })}
            >
              {c}
            </Button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} wide />
          ))}
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
