import type { ImageKey } from "./images";

// Publication dates are intentionally absent until real ones exist.
export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  image: ImageKey;
  sections: { heading: string; paragraphs: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "space-planning-for-modern-homes",
    title: "The Art of Space Planning for Modern Homes",
    description:
      "Discover how furniture placement, movement, natural light and thoughtful storage can transform the experience of a home.",
    category: "Space Planning",
    image: "planning",
    sections: [
      {
        heading: "Start with how you live",
        paragraphs: [
          "A good plan begins with habits rather than furniture. Where do you drop your keys, where does the family actually eat, who works from home and when? Listing these routines often reveals that a home needs fewer rooms and better connections between them.",
          "Once the routines are clear, each activity can be given the space it needs, and no more.",
        ],
      },
      {
        heading: "Protect the paths",
        paragraphs: [
          "People move through a home along a few predictable lines: door to sofa, kitchen to dining table, bedroom to bathroom. When furniture sits across those lines, a room feels smaller than it is.",
          "As a working guide, keep main routes clear and comfortably wide, and let furniture group itself to one side of them.",
        ],
      },
      {
        heading: "Place furniture for conversation and light",
        paragraphs: [
          "Seating arranged to face each other invites conversation; seating lined up against walls rarely does. Pulling a sofa slightly away from the wall can make a living room feel more settled.",
          "Notice where daylight falls through the day. Reading chairs, desks and dining tables benefit from it, while screens are better placed away from direct glare.",
        ],
      },
      {
        heading: "Plan storage early",
        paragraphs: [
          "Storage added at the end tends to become a row of cupboards. Planned early, it can be absorbed into walls, under windows and around doorways, so the room stays calm.",
          "Measure what needs storing before deciding how much storage to build.",
        ],
      },
    ],
  },
  {
    slug: "choosing-materials-for-timeless-interiors",
    title: "How to Choose Materials for Timeless Interiors",
    description:
      "Explore the relationship between texture, maintenance, durability and visual harmony when selecting interior finishes.",
    category: "Materials",
    image: "turnkey",
    sections: [
      {
        heading: "Begin with a restrained palette",
        paragraphs: [
          "Interiors that age well usually rely on a small number of materials used consistently. One timber, one stone, one metal and a few fabrics are often enough for an entire home.",
          "Restraint makes each material easier to appreciate and the whole easier to live with.",
        ],
      },
      {
        heading: "Match the material to the use",
        paragraphs: [
          "Every surface has a job. Kitchen counters meet heat and spills, floors meet footfall, bathroom walls meet moisture. A beautiful finish in the wrong place will not stay beautiful.",
          "Ask how a surface will be cleaned and how it behaves when scratched or stained before committing to it.",
        ],
      },
      {
        heading: "Let texture do the work",
        paragraphs: [
          "Texture adds depth without adding colour. Honed stone beside brushed timber, or a soft bouclé against smooth plaster, creates interest that does not date quickly.",
          "Look at samples in the light of the actual room, at different times of day.",
        ],
      },
      {
        heading: "Think about how it will age",
        paragraphs: [
          "Some materials develop character with use; others simply wear. Natural timber, stone and metal tend to fall in the first group when they are properly finished and maintained.",
          "Choosing with the next ten years in mind usually leads to calmer, more durable decisions.",
        ],
      },
    ],
  },
  {
    slug: "lighting-design-layers",
    title: "Lighting Design: Creating Atmosphere Through Layers",
    description:
      "Understand how ambient, task and accent lighting work together to create comfortable, versatile interiors.",
    category: "Lighting",
    image: "hospitality",
    sections: [
      {
        heading: "Three layers, one room",
        paragraphs: [
          "Comfortable lighting rarely comes from a single source. Ambient light gives general brightness, task light supports a specific activity, and accent light draws attention to a surface or object.",
          "A room that has all three can shift from bright and practical to quiet and warm without changing anything else.",
        ],
      },
      {
        heading: "Ambient light: the base",
        paragraphs: [
          "Ambient lighting should be even and soft. Concealed cove lighting, ceiling fixtures and light reflected from walls all help avoid harsh shadows.",
          "It is worth keeping this layer dimmable so that it can step back in the evening.",
        ],
      },
      {
        heading: "Task light: where you need it",
        paragraphs: [
          "Kitchen counters, desks, dressing mirrors and reading corners need direct, well-placed light. The aim is to light the task without lighting the eyes.",
          "Position task lights so that your own shadow does not fall across the work surface.",
        ],
      },
      {
        heading: "Accent light: depth and mood",
        paragraphs: [
          "Accent lighting gives a room its atmosphere. A wash across a textured wall, a light inside a niche or a lamp beside a chair adds depth that general lighting cannot.",
          "Planning these points along with the furniture layout ensures wiring and switches end up where they are useful.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
