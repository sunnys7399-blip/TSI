// Verified business details. Do not add anything here that the owner has not confirmed.
export const site = {
  name: "The Studio Infinito",
  wordmark: "THE STUDIO INFINITO",
  attribution: "By Sunny Sobhani",
  founder: "Sunny Sobhani",
  tagline: "Thoughtful spaces. Practical thinking. Design brought to life.",
  descriptor: "Interior Design · Space Planning · Turnkey Execution",
  phoneDisplay: "+91 93200 03358",
  phoneHref: "tel:+919320003358",
  // Shown only once a verified business email is supplied.
  email: null as string | null,
  addressLines: [
    "Vishal Palace,",
    "Opposite Mahesh Sukhramani Office,",
    "Ulhasnagar, Maharashtra 421002, India.",
  ],
  serviceArea:
    "Mumbai, Ulhasnagar, Thane, Navi Mumbai and other locations subject to project requirements",
} as const;

export const navItems = [
  { label: "Home", to: "/" },
  { label: "Studio", to: "/studio" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Process", to: "/process" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
] as const;

type SeoInput = { title: string; description: string; type?: "website" | "article" };

/** Per-route head metadata. Canonical URLs are added once the live domain is approved. */
export function seo({ title, description, type = "website" }: SeoInput) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
