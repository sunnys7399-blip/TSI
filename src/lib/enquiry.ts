import { z } from "zod";

export const projectTypes = [
  "Residential",
  "Office",
  "Commercial",
  "Retail",
  "Hospitality",
  "Renovation",
  "Space Planning",
  "Furniture & Styling",
  "Other",
] as const;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,18}$/, "Please enter a valid contact number."),
  projectType: z.enum(projectTypes, { message: "Please choose a project type." }),
  location: z.string().trim().max(120, "Location is too long."),
  area: z.string().trim().max(60, "Area is too long."),
  timeline: z.string().trim().max(120, "Timeline is too long.").default(""),
  investment: z.string().trim().max(120, "Investment range is too long.").default(""),
  description: z
    .string()
    .trim()
    .min(10, "Please tell us a little about your project.")
    .max(2000, "Please keep the description under 2000 characters."),
  consent: z.literal(true, { message: "Please agree to the privacy notice to continue." }),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const studioWhatsApp = "https://wa.me/919320003358";

export function enquiryWhatsAppUrl(d: Enquiry): string {
  const message = [
    "Hello The Studio Infinito, I'd like to discuss a project.",
    "",
    `Name: ${d.fullName}`,
    `Email: ${d.email}`,
    `Contact: ${d.phone}`,
    `Project type: ${d.projectType}`,
    d.location ? `Location: ${d.location}` : "",
    d.area ? `Approximate area: ${d.area}` : "",
    d.timeline ? `Project timeline: ${d.timeline}` : "",
    d.investment ? `Approximate investment range: ${d.investment}` : "",
    "",
    d.description,
  ]
    .filter(Boolean)
    .join("\n");
  return `${studioWhatsApp}?text=${encodeURIComponent(message)}`;
}

/** Returns the cleaned enquiry, or one message per invalid field. */
export function validateEnquiry(
  input: Record<string, unknown>,
): { ok: true; data: Enquiry } | { ok: false; errors: EnquiryErrors } {
  const result = enquirySchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !(field in errors)) {
      errors[field as EnquiryField] = issue.message;
    }
  }
  return { ok: false, errors };
}
