import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/content/site";
import { ContactSection } from "@/components/site/ContactSection";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo({
      title: "Contact The Studio Infinito | Interior Design Enquiries",
      description:
        "Discuss your interior design project with Sunny Sobhani. Visit The Studio Infinito at Vishal Palace, Ulhasnagar, or call +91 93200 03358.",
    }),
  }),
  component: () => <ContactSection page />,
});
