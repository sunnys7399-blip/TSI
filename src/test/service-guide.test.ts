import { describe, expect, it } from "vitest";
import { guideInputSchema, guideResultSchema, guideWhatsAppUrl } from "@/lib/service-guide";
const brief = {
  space: "Home" as const,
  need: "Layout only" as const,
  location: "Thane",
  area: "1200 sq ft",
  brief: "Need a better layout for a three-bedroom flat.",
};
const result = {
  summary: "Start with space planning.",
  recommendations: [{ slug: "space-planning", reason: "Your need is layout only." }],
  questions: [],
  enquirySummary: "A layout study in Thane.",
};
describe("studio guide", () => {
  it("only accepts service recommendations from studio offerings", () => {
    expect(guideResultSchema.safeParse(result).success).toBe(true);
    expect(
      guideResultSchema.safeParse({
        ...result,
        recommendations: [{ slug: "invented-service", reason: "No" }],
      }).success,
    ).toBe(false);
  });
  it("builds the handoff to +91 93200 03358 using original visitor details", () => {
    const url = new URL(guideWhatsAppUrl(brief, result, "Asha Mehta", "asha@example.com"));
    expect(url.pathname).toBe("/919320003358");
    expect(url.searchParams.get("text")).toContain(brief.brief);
    expect(url.searchParams.get("text")).toContain("Space Planning & Layout Design");
    expect(url.searchParams.get("text")).toContain("Asha Mehta");
  });
  it("rejects arbitrary models and underspecified project briefs", () => {
    expect(guideInputSchema.safeParse({ ...brief, model: "other" }).success).toBe(false);
    expect(guideInputSchema.safeParse({ ...brief, brief: "Hi" }).success).toBe(false);
  });
  it("requires the enquiry result to include at least one real service", () => {
    expect(guideResultSchema.safeParse({ ...result, recommendations: [] }).success).toBe(false);
  });
});
