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
    `Suggested services (AI guide, to be confirmed): ${names}`,
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/919320003358?text=${encodeURIComponent(message)}`;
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
