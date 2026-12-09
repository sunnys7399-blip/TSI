import { z } from "zod";
import { services } from "@/content/services";

export const guideInputSchema = z
  .object({
    space: z.enum(["Home", "Office", "Commercial / Retail", "Hospitality", "Not sure"]),
    need: z.enum([
      "Design & planning",
      "Design through execution",
      "Layout only",
      "Furniture & styling",
      "Not sure",
    ]),
    location: z.string().trim().max(120),
    area: z.string().trim().max(60),
    brief: z.string().trim().min(10, "Please share a little more about your space.").max(1800),
  })
  .strict();
export type GuideInput = z.infer<typeof guideInputSchema>;
export const guideResultSchema = z
  .object({
    summary: z.string().min(1).max(1200),
    recommendations: z
      .array(
        z.object({
          slug: z.string().refine((slug) => services.some((s) => s.slug === slug)),
          reason: z.string().min(1).max(600),
        }),
      )
      .min(1)
      .max(3),
    questions: z.array(z.string().min(1).max(300)).max(3),
    enquirySummary: z.string().min(1).max(1800),
  })
  .strict();
export type GuideResult = z.infer<typeof guideResultSchema>;

export function guideWhatsAppUrl(
  input: GuideInput,
  result: GuideResult,
  name: string,
  contact: string,
) {
  const names = result.recommendations
    .map((r) => services.find((s) => s.slug === r.slug)?.title)
    .filter(Boolean)
    .join(", ");
  const message = [
    "Hello The Studio Infinito, I'd like to discuss my project.",
    `Name: ${name.trim()}`,
    contact.trim() ? `Contact: ${contact.trim()}` : "",
    `Space: ${input.space}`,
    `Help needed: ${input.need}`,
    input.location ? `Location: ${input.location}` : "",
    input.area ? `Approximate area: ${input.area}` : "",
    `Project brief: ${input.brief}`,
    `Suggested services (service guide, to be confirmed): ${names}`,
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/919320003358?text=${encodeURIComponent(message)}`;
}

const spaceService: Record<GuideInput["space"], string> = {
  Home: "residential-interior-design",
  Office: "office-interior-design",
  "Commercial / Retail": "commercial-interior-design",
  Hospitality: "hospitality-interior-design",
  "Not sure": "space-planning",
};
const needService: Record<GuideInput["need"], string | undefined> = {
  "Design & planning": "space-planning",
  "Design through execution": "turnkey-interior-execution",
  "Layout only": "space-planning",
  "Furniture & styling": "furniture-selection",
  "Not sure": undefined,
};
// Words too generic to tell one service from another.
const genericWords = new Set(
  "and design designs interior interiors planning services service space spaces room rooms selection the".split(
    " ",
  ),
);
const words = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/color/g, "colour")
    .split(/[^a-z0-9]+/)
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w))
    .filter((w) => w.length > 1 && !genericWords.has(w));

/** Deterministic, in-browser service suggestions: no server, no AI, nothing leaves the page. */
export function recommendServices(input: GuideInput): GuideResult {
  const briefWords = new Set(words(input.brief));
  const picks: { slug: string; reason: string }[] = [];
  const add = (slug: string | undefined, why: string) => {
    const service = services.find((s) => s.slug === slug);
    if (!service || picks.length >= 3 || picks.some((p) => p.slug === slug)) return;
    picks.push({ slug: service.slug, reason: `${why} ${service.summary}`.slice(0, 600) });
  };
  services
    .map((service) => ({ service, hits: words(service.name).filter((w) => briefWords.has(w)) }))
    .filter((m) => m.hits.length > 0)
    .sort((a, b) => b.hits.length - a.hits.length)
    .slice(0, 2)
    .forEach(({ service, hits }) =>
      add(service.slug, `Your brief mentions ${[...new Set(hits)].join(", ")}.`),
    );
  add(spaceService[input.space], `Suited to a ${input.space.toLowerCase()} project.`);
  add(needService[input.need], `Covers the help you asked for: ${input.need.toLowerCase()}.`);
  add("space-planning", "A sound layout is the starting point for most projects.");

  const questions = [
    !input.area && "What is the approximate carpet area of the space?",
    !input.location && "Where is the site located?",
    "Is the space vacant, or will work happen while it is in use?",
    "Do you have a timeline or a budget range in mind?",
  ].filter((q): q is string => Boolean(q));
  const names = picks.map((p) => services.find((s) => s.slug === p.slug)?.title).join(", ");
  return {
    summary: `For a ${input.space.toLowerCase()} project where you need ${input.need.toLowerCase()}, these services are a sensible starting point. The studio confirms scope, fees and timing after discussing your space.`,
    recommendations: picks,
    questions: questions.slice(0, 3),
    enquirySummary: `${input.space} project, ${input.need}. Suggested: ${names}.`.slice(0, 1800),
  };
}

export type GuideEvent =
  | { type: "progress"; message: string }
  | { type: "result"; result: GuideResult }
  | { type: "error"; message: string };
export const guideEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("progress"), message: z.string() }),
  z.object({ type: z.literal("result"), result: guideResultSchema }),
  z.object({ type: z.literal("error"), message: z.string() }),
]);
