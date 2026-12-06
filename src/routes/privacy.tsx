import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { PageIntro } from "@/components/site/Elements";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: seo({
      title: "Privacy Policy | The Studio Infinito",
      description:
        "How information shared with the AI service guide and WhatsApp enquiry form is handled.",
    }),
  }),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageIntro
        eyebrow="PRIVACY"
        title="Your information, considered."
        description="This notice describes the enquiry experience in the current private preview of The Studio Infinito website."
      />
      <div className="container-site pb-24 max-w-4xl space-y-9">
        <section>
          <h2 className="text-3xl mb-4">The enquiry form</h2>
          <p className="text-muted-foreground">
            The form prepares the details you enter — your name, email address, phone number,
            project type and any optional project information — as a WhatsApp message. You choose
            whether to send it in WhatsApp. This website does not save form submissions to a
            database.
          </p>
        </section>
        <section>
          <h2 className="text-3xl mb-4">The AI service guide</h2>
          <p className="text-muted-foreground">
            When you request a suggestion, your space type, project brief and optional location and
            area are sent through Lovable AI Gateway to an AI model. Do not include sensitive
            information. The website does not save guide briefs or recommendations to its database,
            though the AI service may process and retain requests under its own policies. Your name
            and contact information are entered separately for the WhatsApp handoff, not sent with
            the AI request. Suggestions are provisional and need confirmation by the studio.
          </p>
        </section>
        <section>
          <h2 className="text-3xl mb-4">When you send a message</h2>
          <p className="text-muted-foreground">
            Your details are shared with The Studio Infinito so we can discuss your project.
            WhatsApp processes the message under its own terms and privacy policy. Do not include
            sensitive information that is not needed for your enquiry.
          </p>
        </section>
        <section>
          <h2 className="text-3xl mb-4">Questions about your information</h2>
          <p className="text-muted-foreground">
            Contact Sunny Sobhani at{" "}
            <a href="tel:+919320003358" className="text-copper-deep underline">
              +91 93200 03358
            </a>{" "}
            to ask about information you have shared. This notice will be reviewed before the
            website is published.
          </p>
        </section>
      </div>
    </>
  );
}
