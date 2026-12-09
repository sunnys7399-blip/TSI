import { describe, expect, it } from "vitest";
import { enquiryWhatsAppUrl, validateEnquiry } from "@/lib/enquiry";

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
  it("keeps timeline and investment optional", () => {
    const result = validateEnquiry(valid);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.timeline).toBe("");
      expect(result.data.investment).toBe("");
      expect(decodeURIComponent(enquiryWhatsAppUrl(result.data))).not.toContain(
        "Project timeline:",
      );
    }
  });
  it("passes optional preferences to +91 93200 03358 on WhatsApp", () => {
    const result = validateEnquiry({
      ...valid,
      timeline: "Start in 3 months",
      investment: "₹15–20 lakh",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      const url = new URL(enquiryWhatsAppUrl(result.data));
      expect(url.origin + url.pathname).toBe("https://wa.me/919320003358");
      expect(url.searchParams.get("text")).toContain("Project timeline: Start in 3 months");
      expect(url.searchParams.get("text")).toContain("Approximate investment range: ₹15–20 lakh");
    }
  });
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
