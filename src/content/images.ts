// Image files live in src/assets/images/ under their original Lovable filenames
// (see the matching *.webp.asset.json manifests). A missing file renders the palette placeholder.
const files = import.meta.glob<string>("../assets/images/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const file = (name: string) => files[`../assets/images/studio-infinito-${name}.webp`];

export type SiteImage = { src: string | undefined; alt: string; width: number; height: number };

// All imagery is conceptual (generated for this site), never a photograph of completed work.
export const images = {
  hero: {
    src: file("hero"),
    alt: "Conceptual living room with a curved cream sofa, travertine table and arched windows at golden hour",
    width: 1792,
    height: 1008,
  },
  residential: {
    src: file("residential"),
    alt: "Conceptual bedroom with a walnut bed, fluted wardrobe wall and a softly lit arched niche",
    width: 1152,
    height: 1440,
  },
  office: {
    src: file("office"),
    alt: "Conceptual office meeting space with walnut joinery, a long table and glass partitions",
    width: 1152,
    height: 1440,
  },
  retail: {
    src: file("retail"),
    alt: "Conceptual boutique interior with arched display niches and a travertine plinth",
    width: 1152,
    height: 1440,
  },
  hospitality: {
    src: file("hospitality"),
    alt: "Conceptual restaurant lounge with olive velvet seating and warmly lit arches",
    width: 1792,
    height: 1008,
  },
  planning: {
    src: file("planning"),
    alt: "Floor plan drawings beside travertine, timber, fabric and paint samples",
    width: 1152,
    height: 1440,
  },
  turnkey: {
    src: file("turnkey"),
    alt: "Detail of a fluted walnut cabinet meeting a travertine countertop with a brass handle",
    width: 1152,
    height: 1440,
  },
  studio: {
    src: file("studio"),
    alt: "Arched plaster doorway with a boucle armchair and travertine console in warm sunlight",
    width: 1152,
    height: 1440,
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
