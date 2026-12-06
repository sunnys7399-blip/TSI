import { describe, expect, it } from "vitest";
import { blueprintZoom } from "@/lib/blueprint";

describe("blueprint camera", () => {
  it("keeps zoom within the viewer's framing limits", () => {
    expect(blueprintZoom(3, 1)).toBe(3);
    expect(blueprintZoom(-2, -1)).toBe(-2);
    expect(blueprintZoom(0, 1)).toBe(1);
    expect(blueprintZoom(1, -1)).toBe(0);
  });
});
