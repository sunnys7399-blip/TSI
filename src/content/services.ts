import type { ImageKey } from "./images";
import { specialistBriefs } from "./specialist-services";

export type Service = {
  slug: string;
  number: string;
  /** Short name used on cards and in navigation. */
  name: string;
  /** Page H1. */
  title: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  summary: string;
  image: ImageKey;
  intro: string[];
  scope: string[];
  considerations: { title: string; text: string }[];
  /** Shown as a card on the home page. */
  featured: boolean;
};

export const coreServices: Service[] = [
  {
    slug: "residential-interior-design",
    number: "01",
    name: "Residential Interiors",
    title: "Residential Interior Design",
    seoTitle: "Residential Interior Designer in Mumbai | The Studio Infinito",
    seoDescription:
      "Residential interior design for apartments, villas and bungalows across Mumbai and nearby areas, planned around comfort, storage, light and daily life.",
    tagline: "Spaces designed around the way you live.",
    summary:
      "We create thoughtful homes for contemporary lifestyles, balancing comfort, storage, circulation, natural light and individual design preferences.",
    image: "residential",
    intro: [
      "A home works well when it follows the routines of the people living in it. Where the family gathers, where things are stored, how light moves through the day: these decisions shape a home long before finishes are chosen.",
      "We design apartments, villas and bungalows room by room and as a whole, so that living areas, bedrooms, kitchens and storage feel connected rather than assembled.",
    ],
    scope: [
      "Apartment, villa and bungalow interiors",
      "Living room and bedroom design",
      "Modular kitchen design",
      "Wardrobe and storage design",
      "Bathroom interior planning",
      "Home renovation",
    ],
    considerations: [
      {
        title: "Daily routines",
        text: "Layouts are planned around how each room is used from morning to night.",
      },
      {
        title: "Storage that disappears",
        text: "Wardrobes, kitchens and utility storage are sized to what you own and built into the architecture.",
      },
      {
        title: "Light and comfort",
        text: "Natural light, ventilation and layered lighting are considered together.",
      },
      {
        title: "Materials for living",
        text: "Finishes are chosen for how they age and how easily they are maintained.",
      },
    ],
    featured: true,
  },
  {
    slug: "office-interior-design",
    number: "02",
    name: "Corporate & Office Interiors",
    title: "Office Interior Design",
    seoTitle:
      "Office Interior Designer in Mumbai | Corporate Interior Design | The Studio Infinito",
    seoDescription:
      "Corporate and office interior design in Mumbai: efficient workspace planning, reception and meeting areas, and detailing that reflects your brand.",
    tagline: "Workspaces shaped around people and performance.",
    summary:
      "We plan offices that support concentration, collaboration, comfort and brand identity through efficient layouts and considered detailing.",
    image: "office",
    intro: [
      "An office has to serve several kinds of work at once: focused desk time, conversation, meetings and the first impression a visitor forms at reception.",
      "We plan workspaces by studying team sizes, adjacencies and movement, then develop the materials, lighting and furniture that give the office its character.",
    ],
    scope: [
      "Corporate office design",
      "Office space planning",
      "Reception and waiting areas",
      "Conference and meeting rooms",
      "Workstation and cabin layouts",
      "Brand expression through materials and detail",
    ],
    considerations: [
      {
        title: "Efficient layouts",
        text: "Seating, circulation and shared areas are balanced to use the floor plate well.",
      },
      {
        title: "Focus and collaboration",
        text: "Quiet zones and meeting spaces are separated so each works properly.",
      },
      {
        title: "Comfort",
        text: "Lighting, acoustics and ergonomics are treated as part of the design.",
      },
      {
        title: "Identity",
        text: "Materials and detailing carry the organisation's character without relying on signage.",
      },
    ],
    featured: true,
  },
  {
    slug: "commercial-interior-design",
    number: "03",
    name: "Commercial & Retail Interiors",
    title: "Commercial Interior Design",
    seoTitle: "Commercial & Retail Interior Designer in Mumbai | The Studio Infinito",
    seoDescription:
      "Commercial and retail interior design: stores, showrooms, boutiques and brand spaces planned around customer movement, display and operations.",
    tagline: "Environments that express a brand.",
    summary:
      "We develop retail and commercial spaces with attention to customer movement, product display, operational requirements and visual identity.",
    image: "retail",
    intro: [
      "A commercial interior is experienced in motion. Customers enter, look, pause and decide, and the layout either helps that journey or interrupts it.",
      "We design stores, showrooms and boutiques so that display, lighting, storage and billing work for staff as well as for visitors.",
    ],
    scope: [
      "Retail store design",
      "Showroom design",
      "Boutique design",
      "Liquor and wine shop interiors",
      "Brand experience spaces",
      "Clinic, spa and salon interiors",
    ],
    considerations: [
      {
        title: "Customer movement",
        text: "Entry, browsing paths and pause points are planned deliberately.",
      },
      {
        title: "Display",
        text: "Fixtures and lighting are designed around the products they present.",
      },
      {
        title: "Operations",
        text: "Storage, billing and staff movement are resolved within the layout.",
      },
      {
        title: "Visual identity",
        text: "Colour, material and form are used to make the brand recognisable in the space.",
      },
    ],
    featured: true,
  },
  {
    slug: "hospitality-interior-design",
    number: "04",
    name: "Hospitality Interiors",
    title: "Hospitality Interior Design",
    seoTitle:
      "Hospitality Interior Design in Mumbai | Restaurants, Cafés & Hotels | The Studio Infinito",
    seoDescription:
      "Hospitality interior design for cafés, restaurants and boutique hotels, with careful attention to ambience, circulation, materials and guest comfort.",
    tagline: "Spaces that create memorable experiences.",
    summary:
      "From cafés and restaurants to boutique hospitality environments, we explore ambience, circulation, materiality and guest comfort.",
    image: "hospitality",
    intro: [
      "Guests remember how a place felt. Ambience comes from many quiet decisions: the height of a seat, the warmth of the light, the distance between tables.",
      "We plan hospitality interiors so that the guest experience and the service behind it both run smoothly.",
    ],
    scope: [
      "Restaurant interior design",
      "Café interior design",
      "Hotel interior design",
      "Hospitality interior planning",
      "Spa and wellness space interiors",
      "Lighting and ambience design",
    ],
    considerations: [
      {
        title: "Ambience",
        text: "Lighting, texture and colour are layered to set the mood at different times of day.",
      },
      {
        title: "Circulation",
        text: "Guest and service routes are planned so they do not compete.",
      },
      {
        title: "Durability",
        text: "Materials are selected to cope with heavy daily use and cleaning.",
      },
      {
        title: "Comfort",
        text: "Seating, acoustics and spacing are considered from the guest's point of view.",
      },
    ],
    featured: true,
  },
  {
    slug: "space-planning",
    number: "05",
    name: "Space Planning",
    title: "Space Planning & Layout Design",
    seoTitle: "Space Planning Services in Mumbai | The Studio Infinito",
    seoDescription:
      "Space planning and layout design for homes, offices and commercial spaces: proportions, circulation, furniture arrangement and lighting.",
    tagline: "Better use of every square foot.",
    summary:
      "We study proportions, circulation, furniture arrangements, lighting and functional requirements to help spaces work more effectively.",
    image: "planning",
    intro: [
      "Most problems people notice in a space, such as a cramped passage, a dark corner or furniture that never quite fits, begin with the plan.",
      "Space planning tests how a space can be arranged before anything is built, so decisions are made on paper rather than on site.",
    ],
    scope: [
      "Space planning and layout design",
      "Furniture layouts",
      "Circulation and zoning studies",
      "Lighting and electrical point planning",
      "Interior working drawings",
      "3D interior visualisation",
    ],
    considerations: [
      {
        title: "Proportion",
        text: "Room sizes and furniture are checked against real dimensions.",
      },
      {
        title: "Movement",
        text: "Clear routes are kept between entrances, seating and work areas.",
      },
      { title: "Function", text: "Each zone is given the space its activity actually needs." },
      { title: "Flexibility", text: "Layouts allow for how needs may change over time." },
    ],
    featured: true,
  },
  {
    slug: "furniture-selection",
    number: "06",
    name: "Furniture Selection",
    title: "Furniture Selection & Curation",
    seoTitle: "Furniture Selection & Bespoke Furniture Design | The Studio Infinito",
    seoDescription:
      "Furniture selection, bespoke furniture design and interior styling: pieces chosen for scale, comfort, material and how they sit together.",
    tagline: "Pieces chosen to belong.",
    summary:
      "We select and design furniture for scale, comfort and material character, so that each piece supports the space around it.",
    image: "studio",
    intro: [
      "Furniture decides how a room is used and how it feels to sit in. The right piece is as much about proportion and comfort as it is about appearance.",
      "We curate ready pieces, design bespoke furniture and joinery where needed, and bring materials, lighting and décor together into a complete composition.",
    ],
    scope: [
      "Furniture selection and curation",
      "Bespoke furniture design",
      "Custom furniture and joinery",
      "Material and finish selection",
      "Decorative lighting design",
      "Colour consultation, interior styling and décor",
    ],
    considerations: [
      {
        title: "Scale",
        text: "Every piece is checked against the room and the furniture around it.",
      },
      { title: "Comfort", text: "Seat heights, depths and upholstery are chosen for real use." },
      { title: "Material", text: "Timber, stone, metal and fabric are combined with restraint." },
      { title: "Cohesion", text: "Furniture, lighting and décor are selected as one palette." },
    ],
    featured: false,
  },
  {
    slug: "turnkey-interior-execution",
    number: "07",
    name: "Turnkey Interior Execution",
    title: "Turnkey Interior Execution",
    seoTitle: "Turnkey Interior Execution in Mumbai | The Studio Infinito",
    seoDescription:
      "Turnkey interior execution connecting drawings, material specifications, site coordination and implementation for a more structured project journey.",
    tagline: "From considered design to practical delivery.",
    summary:
      "We connect drawings, material specifications, site coordination and implementation to support a more structured project journey.",
    image: "turnkey",
    intro: [
      "A design is only as good as the way it is built. Much of the quality of a finished interior depends on what happens between the drawing and the site.",
      "With turnkey execution, design information, materials and on-ground work are coordinated together, according to a scope agreed before work begins.",
    ],
    scope: [
      "Turnkey interior execution",
      "BOQ and material specifications",
      "Site coordination",
      "Custom furniture and joinery",
      "Renovation and remodelling",
      "Review and handover",
    ],
    considerations: [
      {
        title: "Clear scope",
        text: "What is included is defined and agreed before execution starts.",
      },
      {
        title: "Coordinated information",
        text: "Drawings and specifications guide the work on site.",
      },
      {
        title: "On-ground capability",
        text: "Site engineering and execution are supported by our team and associates.",
      },
      {
        title: "Attention to detail",
        text: "Junctions, finishes and fittings are checked as the work progresses.",
      },
    ],
    featured: true,
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export type DirectoryCategory = {
  id: string;
  label: string;
  /** Detailed page that covers this group. */
  serviceSlug: string;
  items: string[];
};

export const serviceDirectory: DirectoryCategory[] = [
  {
    id: "residential",
    label: "Residential",
    serviceSlug: "residential-interior-design",
    items: [
      "Residential Interior Design",
      "Apartment Interior Design",
      "Villa Interior Design",
      "Bungalow Interior Design",
      "Living Room Design",
      "Bedroom Design",
      "Modular Kitchen Design",
      "Wardrobe & Storage Design",
      "Bathroom Interior Planning",
      "Home Renovation",
    ],
  },
  {
    id: "corporate-commercial",
    label: "Corporate & Commercial",
    serviceSlug: "commercial-interior-design",
    items: [
      "Corporate Office Design",
      "Commercial Interior Design",
      "Office Space Planning",
      "Reception & Waiting Areas",
      "Conference & Meeting Rooms",
      "Retail Store Design",
      "Showroom Design",
      "Boutique Design",
      "Liquor & Wine Shop Interiors",
      "Brand Experience Spaces",
    ],
  },
  {
    id: "hospitality-specialised",
    label: "Hospitality & Specialised Spaces",
    serviceSlug: "hospitality-interior-design",
    items: [
      "Hotel Interior Design",
      "Restaurant Interior Design",
      "Café Interior Design",
      "Hospitality Interior Planning",
      "Clinic Interior Design",
      "Spa Interior Design",
      "Salon Interior Design",
      "Wellness Space Interiors",
    ],
  },
  {
    id: "specialist",
    label: "Specialist Design Services",
    serviceSlug: "space-planning",
    items: [
      "Space Planning & Layout Design",
      "Furniture Selection & Curation",
      "Bespoke Furniture Design",
      "Custom Furniture & Joinery",
      "Material & Finish Selection",
      "Decorative Lighting Design",
      "Colour Consultation",
      "Interior Styling & Décor",
      "3D Interior Visualisation",
      "Interior Working Drawings",
      "BOQ & Material Specifications",
      "Renovation & Remodelling",
      "Site Coordination",
      "Turnkey Interior Execution",
    ],
  },
];

/** Keep the original seven public URLs while giving each directory entry its own page. */
export function directoryServiceSlug(name: string): string {
  const aliases: Record<string, string> = {
    "Residential Interior Design": "residential-interior-design",
    "Corporate Office Design": "office-interior-design",
    "Commercial Interior Design": "commercial-interior-design",
    "Hospitality Interior Planning": "hospitality-interior-design",
    "Space Planning & Layout Design": "space-planning",
    "Furniture Selection & Curation": "furniture-selection",
    "Turnkey Interior Execution": "turnkey-interior-execution",
  };
  return (
    aliases[name] ??
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export const services: Service[] = serviceDirectory
  .flatMap((category) => category.items)
  .map((name, index) => {
    const slug = directoryServiceSlug(name);
    const core = coreServices.find((service) => service.slug === slug);
    if (core) return { ...core, number: String(index + 1).padStart(2, "0") };
    const brief = specialistBriefs.find((entry) => entry.name === name);
    const parent = coreServices.find((entry) => entry.slug === brief?.parent);
    if (!brief || !parent) throw new Error(`Missing authored service: ${name}`);
    return {
      slug,
      number: String(index + 1).padStart(2, "0"),
      name,
      title: name,
      seoTitle: `${name} | The Studio Infinito`,
      seoDescription: brief.summary,
      tagline: brief.tagline,
      summary: brief.summary,
      image: parent.image,
      intro: [brief.approach],
      scope: brief.scope,
      considerations: [...brief.focus, ...parent.considerations.slice(2, 4)],
      featured: false,
    };
  });

export const featuredServices = services.filter((service) => service.featured);

export function relatedServices(slug: string): Service[] {
  const category = serviceDirectory.find((entry) =>
    entry.items.some((name) => directoryServiceSlug(name) === slug),
  );
  if (!category) return [];
  return category.items
    .map((name) => getService(directoryServiceSlug(name)))
    .filter((service): service is Service => Boolean(service) && service?.slug !== slug)
    .slice(0, 4);
}
