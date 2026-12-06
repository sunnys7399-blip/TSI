export type ProcessStage = {
  number: string;
  title: string;
  summary: string;
  details: string[];
};

export const processStages: ProcessStage[] = [
  {
    number: "01",
    title: "Discover",
    summary:
      "We begin by understanding your lifestyle, objectives, functional requirements, investment expectations and project timeline.",
    details: [
      "An initial conversation about how the space is used today and what it needs to do",
      "A review of the site, its dimensions, light and existing conditions",
      "Clarity on priorities, investment range and the timeline you are working towards",
    ],
  },
  {
    number: "02",
    title: "Conceptualise",
    summary:
      "We explore layout possibilities, visual directions, materials and the architectural character of your space.",
    details: [
      "Layout options that test circulation, furniture and storage",
      "A visual direction built from references, colour and material palettes",
      "Discussion and refinement until the concept feels right",
    ],
  },
  {
    number: "03",
    title: "Design & Detail",
    summary:
      "Concepts become coordinated layouts, drawings, specifications and visual presentations appropriate to the project.",
    details: [
      "Developed layouts and interior working drawings",
      "Material, finish, lighting and furniture selections",
      "3D visualisation and BOQ documentation where the scope calls for it",
    ],
  },
  {
    number: "04",
    title: "Execute",
    summary:
      "Approved designs are translated into coordinated work through material planning, vendor communication and on-site execution according to the agreed scope.",
    details: [
      "Material planning and sequencing of site work",
      "Coordination between drawings, vendors and the on-ground team",
      "Regular checks of site work against the approved design",
    ],
  },
  {
    number: "05",
    title: "Handover",
    summary:
      "The completed space is reviewed, outstanding items are addressed as applicable, and relevant handover information is coordinated.",
    details: [
      "A walkthrough of the finished space together",
      "Attention to outstanding items within the agreed scope",
      "Handover information relevant to the project",
    ],
  },
];
