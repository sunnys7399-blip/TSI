import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Layers,
  Ruler,
  Hammer,
  DraftingCompass,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { seo } from "@/content/site";
import { featuredServices } from "@/content/services";
import { projects } from "@/content/projects";
import { articles } from "@/content/journal";
import {
  ConceptImage,
  SectionHeading,
  TextLink,
  ServiceCard,
  ProjectCard,
  JournalCard,
} from "@/components/site/Elements";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { ConsultationCTA } from "@/components/site/ConsultationCTA";
import { ContactSection } from "@/components/site/ContactSection";
import { LivingBlueprint } from "@/components/site/LivingBlueprint";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo({
      title: "Interior Design & Execution Studio in Mumbai | The Studio Infinito",
      description:
        "Discover thoughtful interior design, space planning, furniture selection and turnkey execution with The Studio Infinito by Sunny Sobhani.",
    }),
  }),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="relative min-h-[740px] h-[calc(100svh-48px)] max-h-[1060px] lg:min-h-[780px] overflow-hidden bg-charcoal text-ivory">
        <ConceptImage image="hero" priority caption={false} className="absolute inset-0 parallax" />
        <div className="absolute inset-0 bg-(image:--gradient-hero)" />
        <div className="container-site relative h-full flex flex-col justify-center pt-24 pb-24">
          <div className="hero-rise max-w-2xl">
            <p className="eyebrow text-copper-soft mb-4 sm:mb-6">THE STUDIO INFINITO</p>
            <h1 className="text-[64px] sm:text-[96px] lg:text-[116px] xl:text-[128px] leading-[0.86]">
              Spaces
              <br />
              Beyond
              <br />
              <span className="italic text-copper-soft">Ordinary.</span>
            </h1>
            <p className="font-display text-lg sm:text-2xl text-ivory/90 mt-5 sm:mt-7">
              Thoughtful design. Functional spaces.
              <br className="sm:hidden" /> A more beautiful tomorrow.
            </p>
            <p className="mt-3 sm:mt-4 max-w-md text-xs sm:text-sm leading-relaxed text-ivory/70">
              Every remarkable space begins with an idea. We bring thoughtful design, intelligent
              planning and practical execution together to create interiors that feel personal,
              purposeful and enduring.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">
              <Button asChild variant="copper" size="lg">
                <Link to="/services">
                  Explore Our Expertise <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">
                  Start Your Project <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 border-t border-line-dark">
          <div className="container-site py-5 flex justify-between items-center gap-6">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.17em] text-ivory/70">
              Interior Design · Space Planning · Turnkey Execution
            </p>
            <a
              href="#studio-intro"
              aria-label="Scroll to the studio introduction"
              className="hidden sm:flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-ivory/70"
            >
              Scroll to Explore <ArrowDown className="size-4" />
            </a>
          </div>
        </div>
        <span className="absolute top-32 right-6 lg:right-16 text-[8px] uppercase tracking-[0.2em] text-ivory/60 [writing-mode:vertical-rl]">
          Conceptual Design Study
        </span>
      </section>
      <section
        id="studio-intro"
        className="container-site section-y grid md:grid-cols-2 gap-12 lg:gap-24 items-center"
      >
        <div className="relative reveal">
          <ConceptImage image="studio" className="aspect-[4/4.6] rounded-lg" />
          <div className="absolute -bottom-5 left-6 bg-background py-5 px-7 border border-line">
            <p className="font-display italic text-2xl text-plum">Designed to be lived in.</p>
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="THE STUDIO">
            Design with Intention.
            <br />
            <span className="italic">Spaces with Meaning.</span>
          </SectionHeading>
          <div className="mt-7 space-y-5 text-sm sm:text-base text-muted-foreground">
            <p>
              A space becomes extraordinary when it responds naturally to the people who use it.
            </p>
            <p>
              At The Studio Infinito, we approach every project through the relationship between
              architecture, lifestyle, materials and everyday function.
            </p>
            <p>
              Our work connects creative thinking with practical understanding, resulting in spaces
              designed not only to impress, but to be lived and worked in.
            </p>
          </div>
          <div className="mt-8">
            <TextLink to="/studio">Discover Our Studio</TextLink>
          </div>
          <div className="mt-10 pt-7 border-t border-line grid grid-cols-3 gap-5 text-center">
            <div>
              <DraftingCompass className="size-6 text-copper-deep mx-auto mb-2" />
              <p className="text-xs">Thoughtful Design</p>
            </div>
            <div>
              <Ruler className="size-6 text-copper-deep mx-auto mb-2" />
              <p className="text-xs">Intelligent Planning</p>
            </div>
            <div>
              <Hammer className="size-6 text-copper-deep mx-auto mb-2" />
              <p className="text-xs">Practical Execution</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-muted section-y">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <SectionHeading
              eyebrow="WHAT WE DO"
              description="From personal residences to professional environments, we create interiors that balance aesthetic character with practical purpose."
            >
              Our Expertise
            </SectionHeading>
            <TextLink to="/services">Explore All Services</TextLink>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 mt-12">
            {featuredServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
      <LivingBlueprint />
      <section className="container-site section-y">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="OUR WORK"
            description="Every project begins with a different ambition. Our approach starts with understanding it, then shaping a design response around it."
          >
            Spaces with a Story to Tell.
          </SectionHeading>
          <TextLink to="/projects">Explore Our Work</TextLink>
        </div>
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 lg:gap-12 mt-12 items-start">
          {projects.slice(0, 2).map((p, i) => (
            <div key={p.slug} className={i === 1 ? "md:mt-20" : ""}>
              <ProjectCard project={p} wide={i === 0} />
            </div>
          ))}
        </div>
      </section>
      <ProcessTimeline />
      <section className="container-site section-y grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div>
          <SectionHeading eyebrow="OUR STRENGTH">
            Thoughtful Design.
            <br />
            <span className="italic">Practical Understanding.</span>
          </SectionHeading>
          <p className="mt-7 text-muted-foreground">
            A beautiful interior requires more than a compelling concept. It requires people who
            understand dimensions, materials, site conditions and the details that translate
            drawings into finished spaces.
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            The Studio Infinito works with approximately 26 team members and associates covering
            site engineering and on-ground execution. Careful coordination between planning and
            implementation is essential to creating spaces that work beautifully.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-xs">
            {[
              "Space Planning",
              "Material Understanding",
              "Technical Coordination",
              "Site Execution",
              "Attention to Detail",
            ].map((t) => (
              <p key={t} className="flex items-center gap-2">
                <Check className="size-3.5 text-copper-deep" />
                {t}
              </p>
            ))}
          </div>
        </div>
        <ConceptImage image="planning" className="aspect-[4/4.2] rounded-lg reveal" />
      </section>
      <section className="bg-muted section-y">
        <div className="container-site">
          <SectionHeading eyebrow="OUR COMMITMENT" centered>
            A More Considered
            <br />
            Design Experience.
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-10 mt-12">
            {[
              {
                title: "Personalised Approach",
                text: "Every project begins with listening. We seek to understand how you use your space, what you value and what you hope to achieve.",
                Icon: DraftingCompass,
              },
              {
                title: "Thoughtful Decisions",
                text: "We consider visual appeal alongside practical concerns such as maintenance, materials, circulation and daily comfort.",
                Icon: Layers,
              },
              {
                title: "Coordinated Execution",
                text: "Design information and execution requirements are approached together to support clarity throughout the project.",
                Icon: Hammer,
              },
            ].map(({ title, text, Icon }) => (
              <div key={title} className="border-t border-line pt-7 reveal">
                <Icon className="size-7 text-copper-deep mb-6" />
                <h3 className="text-3xl">{title}</h3>
                <p className="text-sm text-muted-foreground mt-4">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-site section-y">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="IDEAS & PERSPECTIVES"
            description="Practical guidance for creating spaces that feel considered, personal and enduring."
          >
            The Design Journal
          </SectionHeading>
          <TextLink to="/journal">Explore the Journal</TextLink>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {articles.map((a) => (
            <JournalCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
      <ConsultationCTA />
      <ContactSection />
    </>
  );
}
