import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { PageIntro } from "@/components/site/Elements";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: seo({
      title: "Privacy Policy | The Studio Infinito",
      description:
        "How information shared with the service guide and WhatsApp enquiry form is handled.",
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
          <h2 className="text-3xl mb-4">The service guide</h2>
          <p className="text-muted-foreground">
            The service guide matches your space type, needs and project brief against the studio’s
            service information inside your browser. Nothing you type into the guide is sent to a
            server or saved. Your details leave the page only if you choose to continue in WhatsApp.
            Suggestions are provisional and need confirmation by the studio.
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
