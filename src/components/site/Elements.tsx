import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { images, type ImageKey } from "@/content/images";
import type { Service } from "@/content/services";
import type { Project } from "@/content/projects";
import type { Article } from "@/content/journal";

export function SectionHeading({
  eyebrow,
  children,
  description,
  dark = false,
  centered = false,
}: {
  eyebrow?: string;
  children: ReactNode;
  description?: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-3xl reveal`}>
      {eyebrow && (
        <p className={`eyebrow mb-5 ${dark ? "text-copper-soft" : "text-copper-deep"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">{children}</h2>
      {description && (
        <p
          className={`mt-6 max-w-2xl leading-relaxed ${centered ? "mx-auto" : ""} ${dark ? "text-ivory/75" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
export function ConceptImage({
  image,
  className = "",
  priority = false,
  caption = true,
}: {
  image: ImageKey;
  className?: string;
  priority?: boolean;
  caption?: boolean;
}) {
  const asset = images[image];
  return (
    <figure className={cn("relative overflow-hidden", className)}>
      {asset.src ? (
        <img
          src={asset.src}
          alt={asset.alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        // Image file not supplied yet: a palette placeholder keeps the layout intact.
        <div
          role="img"
          aria-label={asset.alt}
          className="absolute inset-0 bg-linear-to-br from-beige via-taupe/60 to-copper/40"
        />
      )}
      {caption && (
        <figcaption className="absolute bottom-3 right-3 bg-charcoal-deep/75 text-ivory px-2 py-1 text-[10px] uppercase tracking-[0.1em]">
          Conceptual Design Study
        </figcaption>
      )}
    </figure>
  );
}
export function TextLink({
  to,
  children,
  dark = false,
}: {
  to: "/studio" | "/services" | "/projects" | "/process" | "/journal" | "/contact";
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <Button
      asChild
      variant="text"
      className={`${dark ? "text-copper-soft hover:text-ivory" : ""} group text-sm`}
    >
      <Link to={to}>
        {children}
        <ArrowRight className="ml-3 transition-transform group-hover:translate-x-1" />
      </Link>
    </Button>
  );
}
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link to="/services/$slug" params={{ slug: service.slug }} className="group block reveal">
      <div className="relative overflow-hidden rounded-lg">
        <ConceptImage image={service.image} className="aspect-[4/4.5]" caption={false} />
        <div className="absolute inset-0 bg-(image:--gradient-card)" />
        <span className="absolute left-5 top-5 text-ivory/90 text-xs">{service.number}</span>
        <span className="absolute right-5 top-5 text-ivory/80">
          <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
          <h3 className="text-3xl">{service.name}</h3>
          <p className="mt-3 text-xs text-ivory/80 leading-relaxed">{service.tagline}</p>
          <p className="mt-4 text-[9px] uppercase tracking-[0.12em] text-ivory/60">
            Conceptual Design Study
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{service.summary}</p>
    </Link>
  );
}
export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="group block reveal">
      <ConceptImage
        image={project.image}
        className={`${wide ? "aspect-[16/10]" : "aspect-[4/4.4]"} rounded-lg`}
      />
      <div className="mt-5 flex justify-between items-start gap-4">
        <div>
          <p className="eyebrow text-copper-deep text-[10px] mb-2">
            {project.categories.join(" · ")}
          </p>
          <h3 className="text-3xl">{project.name}</h3>
        </div>
        <ArrowUpRight className="size-5 mt-2 shrink-0 text-copper-deep" />
      </div>
    </Link>
  );
}
export function JournalCard({ article }: { article: Article }) {
  return (
    <Link to="/journal/$slug" params={{ slug: article.slug }} className="group block reveal">
      <ConceptImage image={article.image} className="aspect-[4/3] rounded-lg" />
      <p className="eyebrow text-copper-deep text-[10px] mt-5 mb-3">{article.category}</p>
      <h3 className="text-3xl leading-[1.15] group-hover:text-copper-deep transition-colors">
        {article.title}
      </h3>
      <p className="mt-3 text-sm text-muted-foreground">{article.description}</p>
      <span className="inline-flex gap-3 items-center mt-4 text-xs font-medium text-copper-deep">
        Read Story <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="container-site pt-38 pb-16 lg:pt-48 lg:pb-24">
      <p className="eyebrow text-copper-deep mb-5">{eyebrow}</p>
      <h1 className="max-w-5xl text-5xl sm:text-6xl lg:text-8xl">{title}</h1>
      <p className="mt-6 text-muted-foreground max-w-2xl text-base sm:text-lg">{description}</p>
    </section>
  );
}
export function Breadcrumb({
  section,
  to,
  name,
}: {
  section: string;
  to: "/services" | "/projects" | "/journal";
  name: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-xs text-muted-foreground mb-8 flex gap-2 flex-wrap"
    >
      <Link to="/" className="hover:text-copper-deep">
        Home
      </Link>
      <span>/</span>
      <Link to={to} className="hover:text-copper-deep">
        {section}
      </Link>
      <span>/</span>
      <span aria-current="page">{name}</span>
    </nav>
  );
}
