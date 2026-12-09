import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { ServiceGuide } from "@/components/site/ServiceGuide";
export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: seo({
      title: "Find the Right Interior Service | The Studio Infinito Guide",
      description:
        "Describe your space to see which of The Studio Infinito’s services fit your project, then discuss it with the studio on WhatsApp.",
    }),
  }),
  component: ServiceGuide,
});
