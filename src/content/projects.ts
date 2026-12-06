import type { ImageKey } from "./images";

export const projectCategories = [
  "Residential",
  "Corporate",
  "Commercial",
  "Retail",
  "Hospitality",
  "Turnkey",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

/**
 * Full shape of a project detail page. Only `conceptual` studies are published for now;
 * the optional fields are filled in when verified project assets are supplied.
 */
export type Project = {
  slug: string;
  name: string;
  categories: ProjectCategory[];
  image: ImageKey;
  conceptual: boolean;
  focus: string;
  location?: string;
  area?: string;
  projectType?: string;
  scope?: string[];
  designChallenges?: string;
  planningApproach?: string;
  materials?: string[];
  execution?: string;
  photographs?: ImageKey[];
  drawings?: ImageKey[];
  renders?: ImageKey[];
};

export const projects: Project[] = [
  {
    slug: "arched-living-room-study",
    name: "Arched Living Room",
    categories: ["Residential"],
    image: "hero",
    conceptual: true,
    focus: "Openness, soft curves and evening light in a family living space.",
  },
  {
    slug: "quiet-bedroom-study",
    name: "Quiet Bedroom Suite",
    categories: ["Residential"],
    image: "residential",
    conceptual: true,
    focus: "Built-in storage and a calm palette for a restful private room.",
  },
  {
    slug: "walnut-meeting-suite-study",
    name: "Walnut Meeting Suite",
    categories: ["Corporate"],
    image: "office",
    conceptual: true,
    focus: "A meeting space balancing privacy, acoustics and warmth.",
  },
  {
    slug: "boutique-niches-study",
    name: "Boutique with Display Niches",
    categories: ["Retail", "Commercial"],
    image: "retail",
    conceptual: true,
    focus: "Arched niches and a central plinth guiding customers through the store.",
  },
  {
    slug: "evening-lounge-study",
    name: "Evening Dining Lounge",
    categories: ["Hospitality", "Commercial"],
    image: "hospitality",
    conceptual: true,
    focus: "Layered low lighting and banquette seating for an intimate dining room.",
  },
  {
    slug: "joinery-detail-study",
    name: "Fluted Joinery Detail",
    categories: ["Turnkey"],
    image: "turnkey",
    conceptual: true,
    focus: "How timber, stone and metal meet in a carefully executed cabinet.",
  },
];
