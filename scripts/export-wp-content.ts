// Exports the site's editorial content to the TSI Studio Core plugin, so WordPress imports
// exactly what the React site (and Lovable) edit. Run: bun run wp:content
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { site } from "../src/content/site";
import { services, serviceDirectory, directoryServiceSlug } from "../src/content/services";
import { projects } from "../src/content/projects";
import { articles } from "../src/content/journal";
import { processStages } from "../src/content/process";
import { projectTypes, studioWhatsApp } from "../src/lib/enquiry";

const out = resolve(import.meta.dirname, "../wordpress/plugins/tsi-studio-core/data/content.json");

// src/content/images.ts uses Vite's import.meta.glob, which Bun cannot run, so its alt text
// and dimensions are read from the source. The files ship in the plugin's assets/images.
const imageSource = readFileSync(resolve(import.meta.dirname, "../src/content/images.ts"), "utf8");
const images = Object.fromEntries(
  [
    ...imageSource.matchAll(
      /(\w+): \{\s*src: file\("([\w-]+)"\),\s*alt: "([^"]+)",\s*width: (\d+),\s*height: (\d+)/g,
    ),
  ].map(([, key, name, alt, width, height]) => [
    key,
    { file: `studio-infinito-${name}.webp`, alt, width: Number(width), height: Number(height) },
  ]),
);
if (Object.keys(images).length !== 8) throw new Error("Expected 8 images in src/content/images.ts");

// V8 service pages: content/v8/services/*.md, parsed by heading. The editorial note, the trust
// evidence checklist, the 3D build instructions and the image-alt hint are internal and dropped.
const v8Dir = resolve(import.meta.dirname, "../content/v8");
const v8Meta = JSON.parse(readFileSync(resolve(v8Dir, "data/services.json"), "utf8")) as {
  slug: string;
  index_state: string;
}[];
const v8Scenes = JSON.parse(readFileSync(resolve(v8Dir, "data/scene_manifests.json"), "utf8")) as {
  service_slug: string;
  title: string;
  scene_family: string;
  interaction: string;
  aria_label: string;
}[];
// Still image behind each scene family until its 3D view loads: the closest of the 8 bundled concepts.
const familyPoster: Record<string, string> = {
  living_salon: "hero",
  compact_apartment: "hero",
  villa_courtyard: "studio",
  bungalow_arrival: "studio",
  bedroom_suite: "residential",
  hotel_suite: "residential",
  kitchen_gallery: "turnkey",
  storage_wall: "turnkey",
  bathroom_spa: "turnkey",
  joinery_exploded: "turnkey",
  office_atelier: "office",
  boardroom: "office",
  retail_gallery: "retail",
  boutique_gallery: "retail",
  brand_gallery: "retail",
  salon_station: "retail",
  wine_gallery: "hospitality",
  dining_salon: "hospitality",
  cafe_lounge: "hospitality",
  lighting_atelier: "hospitality",
  welcome_lobby: "studio",
  clinic_lobby: "studio",
  wellness_suite: "studio",
  furniture_vignette: "studio",
  styling_vignette: "studio",
  renovation_shell: "planning",
  blueprint_engine: "planning",
  material_atelier: "planning",
  palette_studio: "planning",
  drawing_overlay: "planning",
  takeoff_scene: "planning",
  construction_stage: "planning",
};
const knownSlugs = new Set(services.map((service) => service.slug));
const sitePaths = new Set([
  "/process/",
  "/contact/",
  "/projects/",
  "/journal/",
  "/studio/",
  "/faq/",
  "/services/",
]);

function parseV8Service(file: string) {
  const md = readFileSync(resolve(v8Dir, "services", file), "utf8").replace(/\r\n/g, "\n");
  const field = (name: string) =>
    md.match(new RegExp(`^\\*\\*${name}:\\*\\* (.+?)\\s*$`, "m"))?.[1] ?? "";
  const sections = new Map<string, string>();
  for (const part of md.split(/^## /m).slice(1)) {
    const [heading, ...rest] = part.split("\n");
    sections.set(heading.split(" — ")[0].trim(), `${heading}\n${rest.join("\n")}`);
  }
  const section = (name: string) => {
    const text = sections.get(name);
    if (!text) throw new Error(`${file}: missing section "${name}"`);
    return text.split("\n").slice(1).join("\n");
  };
  const paragraphs = (text: string) =>
    text
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter((block) => block && !/^(-|#|\*\*CTA)/.test(block));
  const list = (text: string) => [...text.matchAll(/^- (.+)$/gm)].map((match) => match[1].trim());
  const slug = (field("Primary URL").match(/\/services\/([\w-]+)\//) ?? [])[1];
  if (!slug || !knownSlugs.has(slug)) throw new Error(`${file}: unknown service slug ${slug}`);
  const scene = v8Scenes.find((item) => item.service_slug === slug);
  const meta = v8Meta.find((item) => item.slug === slug);
  if (!scene || !meta) throw new Error(`${file}: no scene manifest or service record`);

  const related = [
    ...section("Related work and internal links").matchAll(/^- \[(.+?)\]\((.+?)\)$/gm),
  ].map(([, label, url]) => {
    const service = url.match(/^\/services\/([\w-]+)\/$/)?.[1];
    if (service ? !knownSlugs.has(service) : !sitePaths.has(url))
      throw new Error(`${file}: broken link ${url}`);
    return { label, url };
  });
  return {
    slug,
    seoTitle: field("SEO title"),
    seoDescription: field("Meta description"),
    indexState: meta.index_state === "index" ? "index" : "noindex",
    hero: (sections.get("Hero") ?? "").split("\n")[0].split(" — ")[1]?.trim() ?? "",
    heroText: paragraphs(section("Hero"))[0] ?? "",
    cta: (() => {
      const [, label = "", url = ""] =
        section("Hero").match(/^\*\*CTA:\*\* (.+?) → `(.+?)`/m) ?? [];
      if (url !== `/contact/?service=${slug}`) throw new Error(`${file}: unexpected CTA ${url}`);
      return { label, url };
    })(),
    challenge: paragraphs(section("The challenge behind the brief")),
    approach: paragraphs(section("Our approach")),
    scope: list(section("What the scope can include")),
    considerations: [
      ...section("The details that shape the outcome").matchAll(/^### (.+)\n+([^\n#][^\n]*)/gm),
    ].map(([, title, text]) => ({ title: title.trim(), text: text.trim() })),
    deliverables: list(section("Typical handoff materials")),
    safeguards: list(section("Design and execution safeguards")),
    faqs: [...section("Questions clients ask").matchAll(/^\*\*(.+?)\*\*\s*\n(.+)$/gm)].map(
      ([, q, a]) => ({
        question: q.trim(),
        answer: a.trim(),
      }),
    ),
    related,
    scene: {
      title: scene.title,
      family: scene.scene_family,
      interaction: scene.interaction,
      label: scene.aria_label,
      poster: familyPoster[scene.scene_family] ?? "",
    },
  };
}
const v8Services = readdirSync(resolve(v8Dir, "services"))
  .filter((file) => file.endsWith(".md"))
  .sort()
  .map(parseV8Service);
if (v8Services.length !== 42)
  throw new Error(`Expected 42 V8 services, found ${v8Services.length}`);
for (const service of v8Services) {
  const empty = Object.entries(service).find(([, value]) =>
    Array.isArray(value) ? !value.length : !value,
  );
  if (empty) throw new Error(`${service.slug}: empty ${empty[0]}`);
}

const content = {
  generated: "Do not edit: generated from src/content by scripts/export-wp-content.ts",
  site,
  serviceGroups: serviceDirectory.map((group) => ({
    id: group.id,
    label: group.label,
    services: group.items.map(directoryServiceSlug),
  })),
  services,
  // Only conceptual studies exist; they must never be presented as completed client work.
  projects,
  articles,
  process: processStages,
  images,
  enquiry: { projectTypes, whatsapp: studioWhatsApp },
  v8Services,
};

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify(content, null, 2)}\n`);
console.log(
  `Wrote ${services.length} services, ${projects.length} projects, ${articles.length} articles to ${out}`,
);
