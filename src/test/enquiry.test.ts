import { describe, expect, it } from "vitest";
import { validateEnquiry } from "@/lib/enquiry";

const valid = {
  fullName: "Asha Mehta",
  email: "asha@example.com",
  phone: "+91 98200 12345",
  projectType: "Residential",
  location: "Thane",
  area: "1200 sq ft",
  description: "A three bedroom apartment that needs a full interior.",
  consent: true,
};

describe("enquiry validation", () => {
  it("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid).ok).toBe(true);
  });

  it("requires privacy consent", () => {
    const result = validateEnquiry({ ...valid, consent: false });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.consent).toBeTruthy();
  });

  it("rejects an invalid email and a missing project type", () => {
    const result = validateEnquiry({ ...valid, email: "asha@", projectType: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.email).toBeTruthy();
      expect(result.errors.projectType).toBeTruthy();
    }
  });

  it("allows location and area to be left empty", () => {
    expect(validateEnquiry({ ...valid, location: "", area: "" }).ok).toBe(true);
  });
});
