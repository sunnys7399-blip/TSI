// Exports the site's editorial content to the TSI Studio Core plugin, so WordPress imports
// exactly what the React site (and Lovable) edit. Run: bun run wp:content
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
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
};

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify(content, null, 2)}\n`);
console.log(
  `Wrote ${services.length} services, ${projects.length} projects, ${articles.length} articles to ${out}`,
);
