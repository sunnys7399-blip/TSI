import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { ServiceGuide } from "@/components/site/ServiceGuide";
export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: seo({
      title: "Find the Right Interior Service | The Studio Infinito Guide",
      description:
        "Describe your space to get AI-assisted guidance based on The Studio Infinito’s services, then discuss your project with the studio on WhatsApp.",
    }),
  }),
  component: ServiceGuide,
});
