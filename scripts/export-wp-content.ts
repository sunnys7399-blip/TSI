// Exports the site's editorial content to the TSI Studio Core plugin, so WordPress imports
// exactly what the React site (and Lovable) edit. Run: bun run wp:content
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { site } from "../src/content/site";
import { services, serviceDirectory, directoryServiceSlug } from "../src/content/services";
import { projects } from "../src/content/projects";
import { articles } from "../src/content/journal";
import { processStages } from "../src/content/process";
import { projectTypes, studioWhatsApp } from "../src/lib/enquiry";

const out = resolve(import.meta.dirname, "../wordpress/plugins/tsi-studio-core/data/content.json");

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
  enquiry: { projectTypes, whatsapp: studioWhatsApp },
};

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify(content, null, 2)}\n`);
console.log(
  `Wrote ${services.length} services, ${projects.length} projects, ${articles.length} articles to ${out}`,
);
