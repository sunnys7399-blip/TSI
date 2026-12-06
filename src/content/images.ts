import hero from "@/assets/hero.webp.asset.json";
import residential from "@/assets/residential.webp.asset.json";
import office from "@/assets/office.webp.asset.json";
import retail from "@/assets/retail.webp.asset.json";
import hospitality from "@/assets/hospitality.webp.asset.json";
import planning from "@/assets/planning.webp.asset.json";
import turnkey from "@/assets/turnkey.webp.asset.json";
import studio from "@/assets/studio.webp.asset.json";

export type SiteImage = { src: string; alt: string; width: number; height: number };

// All imagery is conceptual (generated for this site), never a photograph of completed work.
export const images = {
  hero: {
    src: hero.url,
    alt: "Conceptual living room with a curved cream sofa, travertine table and arched windows at golden hour",
    width: 1792,
    height: 1008,
  },
  residential: {
    src: residential.url,
    alt: "Conceptual bedroom with a walnut bed, fluted wardrobe wall and a softly lit arched niche",
    width: 1152,
    height: 1440,
  },
  office: {
    src: office.url,
    alt: "Conceptual office meeting space with walnut joinery, a long table and glass partitions",
    width: 1152,
    height: 1440,
  },
  retail: {
    src: retail.url,
    alt: "Conceptual boutique interior with arched display niches and a travertine plinth",
    width: 1152,
    height: 1440,
  },
  hospitality: {
    src: hospitality.url,
    alt: "Conceptual restaurant lounge with olive velvet seating and warmly lit arches",
    width: 1792,
    height: 1008,
  },
  planning: {
    src: planning.url,
    alt: "Floor plan drawings beside travertine, timber, fabric and paint samples",
    width: 1152,
    height: 1440,
  },
  turnkey: {
    src: turnkey.url,
    alt: "Detail of a fluted walnut cabinet meeting a travertine countertop with a brass handle",
    width: 1152,
    height: 1440,
  },
  studio: {
    src: studio.url,
    alt: "Arched plaster doorway with a boucle armchair and travertine console in warm sunlight",
    width: 1152,
    height: 1440,
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
