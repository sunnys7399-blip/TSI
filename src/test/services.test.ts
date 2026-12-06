import { describe, expect, it } from "vitest";
import { directoryServiceSlug, getService, serviceDirectory, services } from "@/content/services";

describe("42-service library", () => {
  it("provides exactly 42 distinct offerings", () => {
    expect(services).toHaveLength(42);
    expect(new Set(services.map((service) => service.slug)).size).toBe(42);
  });
  it("resolves every listed offering to a dedicated page", () => {
    const names = serviceDirectory.flatMap((category) => category.items);
    expect(names).toHaveLength(42);
    for (const name of names)
      expect(getService(directoryServiceSlug(name))?.slug).toBe(directoryServiceSlug(name));
  });
  it("preserves the seven existing service URLs", () => {
    for (const slug of [
      "residential-interior-design",
      "office-interior-design",
      "commercial-interior-design",
      "hospitality-interior-design",
      "space-planning",
      "furniture-selection",
      "turnkey-interior-execution",
    ]) {
      expect(getService(slug)?.slug).toBe(slug);
    }
  });
});
