import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { PageIntro } from "@/components/site/Elements";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: seo({
      title: "Website Terms | The Studio Infinito",
      description:
        "Terms for viewing The Studio Infinito's private development preview and conceptual design content.",
    }),
  }),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageIntro
        eyebrow="WEBSITE TERMS"
        title="A note on this preview."
        description="The website is currently a private development preview. It is not an offer or a project agreement."
      />
      <div className="container-site pb-24 max-w-4xl space-y-9">
        <section>
          <h2 className="text-3xl mb-4">Conceptual content</h2>
          <p className="text-muted-foreground">
            Images labelled Conceptual Design Study are generated design references, not photographs
            of completed client projects. No client, project location or completed project count is
            implied.
          </p>
        </section>
        <section>
          <h2 className="text-3xl mb-4">Project enquiries</h2>
          <p className="text-muted-foreground">
            A conversation about a project does not create a service agreement. Scope, deliverables,
            fees and timelines are discussed and agreed separately for each project. Journal
            articles are general design guidance, not site-specific technical advice.
          </p>
        </section>
        <section>
          <h2 className="text-3xl mb-4">Publication</h2>
          <p className="text-muted-foreground">
            The final content, branding and website terms will be reviewed before public launch.
            Questions can be directed to Sunny Sobhani at{" "}
            <a href="tel:+919320003358" className="text-copper-deep underline">
              +91 93200 03358
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
