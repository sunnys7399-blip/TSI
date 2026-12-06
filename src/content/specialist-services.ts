/** Authored specialist briefs; shared templates must not turn these into generic duplicates. */
export type SpecialistBrief = {
  name: string;
  parent: string;
  tagline: string;
  summary: string;
  approach: string;
  scope: string[];
  focus: { title: string; text: string }[];
};

export const specialistBriefs: SpecialistBrief[] = [
  {
    name: "Apartment Interior Design",
    parent: "residential-interior-design",
    tagline: "A considered home within a shared building.",
    summary:
      "Apartment interiors that balance connected living areas, practical storage and privacy within the constraints of an existing floor plate.",
    approach:
      "We begin with the apartment's dimensions, daylight and fixed service points. Furniture layouts and built-in storage are developed alongside the everyday routines of the household, with building access and society requirements discussed before execution.",
    scope: [
      "Room-by-room apartment layouts",
      "Integrated storage and utility planning",
      "Kitchen and living area connections",
      "Finish and lighting coordination",
    ],
    focus: [
      {
        title: "Fixed constraints",
        text: "Columns, shafts and existing plumbing inform the layout rather than being treated as afterthoughts.",
      },
      {
        title: "Shared spaces",
        text: "Dining, seating and circulation are balanced without letting one activity crowd another.",
      },
    ],
  },
  {
    name: "Villa Interior Design",
    parent: "residential-interior-design",
    tagline: "A connected vision across a larger home.",
    summary:
      "Villa interiors planned around generous rooms, family routines, guest areas and the relationship between indoor and outdoor space.",
    approach:
      "A villa is considered as a sequence of spaces, not a collection of unrelated rooms. We study arrival, shared living areas, private rooms and connections to terraces or gardens, then carry a coherent material language through the home.",
    scope: [
      "Whole-home zoning and furniture layouts",
      "Family and guest area planning",
      "Indoor–outdoor visual connections",
      "Coordinated room palettes and detailing",
    ],
    focus: [
      {
        title: "Connected levels",
        text: "Stair landings and passages form part of the interior experience, alongside the primary rooms.",
      },
      {
        title: "Room proportions",
        text: "Furniture groupings give larger rooms an inviting scale without filling every available surface.",
      },
    ],
  },
  {
    name: "Bungalow Interior Design",
    parent: "residential-interior-design",
    tagline: "Character and comfort, room by room.",
    summary:
      "Bungalow interiors shaped around the home's existing character, family gathering spaces and comfortable transitions between rooms.",
    approach:
      "We look at the bungalow's openings, proportions and existing features before deciding what to retain or change. The design brings furniture, storage and finishes together while keeping the movement between rooms clear.",
    scope: [
      "Existing-home interior assessment",
      "Living and private room planning",
      "Storage and furniture coordination",
      "Material continuity across the home",
    ],
    focus: [
      {
        title: "Existing character",
        text: "Features worth retaining are identified before new finishes and joinery are proposed.",
      },
      {
        title: "Family gathering",
        text: "Shared rooms are arranged around conversation, dining and everyday use.",
      },
    ],
  },
  {
    name: "Living Room Design",
    parent: "residential-interior-design",
    tagline: "Room for conversation and everyday life.",
    summary:
      "Living rooms that bring seating, media, lighting and display together without compromising circulation or comfort.",
    approach:
      "We start with how the room is used: quiet evenings, family time or welcoming visitors. Seating is tested against walking routes and viewing angles before the finishes, lighting and smaller pieces are selected.",
    scope: [
      "Seating and conversation layouts",
      "Media unit and display planning",
      "Layered lighting concepts",
      "Furniture and soft furnishing selection",
    ],
    focus: [
      {
        title: "Conversation",
        text: "The distance and orientation between seats support comfortable interaction.",
      },
      {
        title: "Visual balance",
        text: "Media, art and storage are composed without making every wall compete for attention.",
      },
    ],
  },
  {
    name: "Bedroom Design",
    parent: "residential-interior-design",
    tagline: "A quieter setting for daily routines.",
    summary:
      "Bedroom interiors with considered bed placement, wardrobe access, bedside lighting and a calm material palette.",
    approach:
      "Bed position, wardrobe openings and the route through the room establish the plan. We then consider light control, bedside conveniences and the balance between open surfaces and concealed storage.",
    scope: [
      "Bed and bedside layouts",
      "Wardrobe and dressing area integration",
      "Reading and ambient lighting",
      "Upholstery, curtains and finish palettes",
    ],
    focus: [
      {
        title: "Clear access",
        text: "Bedside passages and wardrobe doors are checked together, not independently.",
      },
      {
        title: "Restful light",
        text: "Reading light and general illumination are separated to suit different routines.",
      },
    ],
  },
  {
    name: "Modular Kitchen Design",
    parent: "residential-interior-design",
    tagline: "A kitchen organised around the way you cook.",
    summary:
      "Kitchen layouts that coordinate preparation, cooking, washing, appliances and accessible storage within the available space.",
    approach:
      "We discuss cooking habits and appliance needs before arranging cabinets. Worktops, sink positions, service points and storage are considered together, with material choices reviewed for cleaning and daily wear.",
    scope: [
      "Kitchen workflow and cabinet layouts",
      "Appliance and service-point planning",
      "Worktop and backsplash selection",
      "Storage accessories and task lighting",
    ],
    focus: [
      {
        title: "Working sequence",
        text: "Preparation, washing and cooking zones are arranged to reduce unnecessary movement.",
      },
      {
        title: "Maintenance",
        text: "Surfaces, joints and fittings are assessed for everyday cleaning and access.",
      },
    ],
  },
  {
    name: "Wardrobe & Storage Design",
    parent: "residential-interior-design",
    tagline: "A place for what you actually own.",
    summary:
      "Wardrobes and integrated storage planned around clothing, household items, access and the proportions of the room.",
    approach:
      "Storage starts with an inventory, not a standard cabinet. Hanging lengths, drawers, shelves and less frequently used items are arranged to suit the household, then the exterior is designed to sit quietly within the room.",
    scope: [
      "Storage inventory and capacity planning",
      "Wardrobe internal arrangements",
      "Integrated utility and household storage",
      "Door, hardware and finish selection",
    ],
    focus: [
      {
        title: "Useful capacity",
        text: "Internal sizes reflect the items to be stored rather than only the outside dimensions.",
      },
      {
        title: "Opening clearance",
        text: "Doors and drawers are checked against beds, passages and other furniture.",
      },
    ],
  },
  {
    name: "Bathroom Interior Planning",
    parent: "residential-interior-design",
    tagline: "Small spaces, carefully resolved.",
    summary:
      "Bathroom planning that coordinates fixtures, wet and dry areas, vanity storage and material choices around existing services.",
    approach:
      "We review dimensions and plumbing locations before arranging the bathroom. The plan considers comfortable fixture access, drainage coordination and moisture exposure; technical execution requirements are confirmed with the relevant specialists.",
    scope: [
      "Fixture layouts and access clearances",
      "Wet and dry area zoning",
      "Vanity and accessory planning",
      "Surface and lighting selection",
    ],
    focus: [
      {
        title: "Wet areas",
        text: "Water exposure and cleaning needs guide the choice and placement of materials.",
      },
      {
        title: "Service access",
        text: "Plumbing connections and maintenance access are reviewed before details are finalised.",
      },
    ],
  },
  {
    name: "Home Renovation",
    parent: "residential-interior-design",
    tagline: "A new chapter for an existing home.",
    summary:
      "Home renovation planning that identifies what to retain, what to improve and how new interiors fit existing site conditions.",
    approach:
      "We begin by understanding the present home and the reasons for change. Layout improvements and material updates are prioritised against the agreed budget, while site access and any occupied-home constraints inform the proposed sequence.",
    scope: [
      "Existing interior review",
      "Retain-and-replace planning",
      "Updated layouts and finishes",
      "Renovation scope and work sequencing",
    ],
    focus: [
      {
        title: "Selective change",
        text: "Elements that remain useful are considered before wholesale replacement.",
      },
      {
        title: "Site realities",
        text: "Hidden conditions may need further assessment once work begins; the scope is reviewed accordingly.",
      },
    ],
  },
  {
    name: "Office Space Planning",
    parent: "office-interior-design",
    tagline: "A floor plate that supports the team.",
    summary:
      "Office layouts organised around team size, work patterns, meeting needs and efficient circulation.",
    approach:
      "We map departments, shared resources and visitor movement before developing seating arrangements. Layout options balance focused work with collaboration and allow discussion of future capacity without assuming that more desks always means a better office.",
    scope: [
      "Team adjacency and capacity studies",
      "Workstation and cabin layouts",
      "Meeting and shared resource zoning",
      "Circulation and furniture clearance checks",
    ],
    focus: [
      {
        title: "Adjacencies",
        text: "Teams that work together are located deliberately, with shared facilities within practical reach.",
      },
      {
        title: "Capacity",
        text: "Seat counts are tested alongside passage widths, comfort and operational needs.",
      },
    ],
  },
  {
    name: "Reception & Waiting Areas",
    parent: "office-interior-design",
    tagline: "An arrival that feels clear and welcoming.",
    summary:
      "Reception and waiting spaces that combine visitor orientation, comfortable seating and a considered first impression.",
    approach:
      "We study the entrance, visitor flow and reception team's requirements. The desk, seating and brand expression are then composed together, keeping onward routes legible and avoiding congestion around the arrival point.",
    scope: [
      "Arrival and visitor flow planning",
      "Reception desk and storage design",
      "Waiting furniture arrangements",
      "Brand, material and lighting coordination",
    ],
    focus: [
      {
        title: "Orientation",
        text: "Visitors can understand where to wait and where to go next without a cluttered layout.",
      },
      {
        title: "Desk function",
        text: "Equipment, paperwork and staff movement are accommodated behind the visitor-facing surface.",
      },
    ],
  },
  {
    name: "Conference & Meeting Rooms",
    parent: "office-interior-design",
    tagline: "Spaces for a better exchange of ideas.",
    summary:
      "Meeting rooms planned around seating capacity, sightlines, presentations, lighting and acoustic comfort.",
    approach:
      "The number of people and the types of meetings establish the table arrangement. We coordinate screen positions, power access and lighting with furniture and discuss acoustic treatment and equipment requirements with the relevant suppliers.",
    scope: [
      "Meeting table and seating layouts",
      "Presentation sightline planning",
      "Power and equipment coordination",
      "Lighting and acoustic finish concepts",
    ],
    focus: [
      {
        title: "Sightlines",
        text: "Seats and screens are checked so presentations do not require awkward viewing positions.",
      },
      {
        title: "Conversation",
        text: "Room finishes and boundaries are considered for speech comfort and privacy.",
      },
    ],
  },
  {
    name: "Retail Store Design",
    parent: "commercial-interior-design",
    tagline: "A natural path from discovery to purchase.",
    summary:
      "Retail interiors that organise products, browsing routes, display lighting and staff operations around the store's format.",
    approach:
      "Product categories and customer behaviour guide the plan. We arrange entry displays, browsing zones and billing together, then develop fixtures and lighting that present merchandise clearly while leaving room for stock handling.",
    scope: [
      "Customer journey and merchandise zoning",
      "Display fixture concepts",
      "Billing and back-of-house layouts",
      "Product-focused lighting and finishes",
    ],
    focus: [
      {
        title: "Browseability",
        text: "Display density is balanced with clear aisles and comfortable pause points.",
      },
      {
        title: "Stock movement",
        text: "Replenishment routes and storage are considered alongside customer-facing areas.",
      },
    ],
  },
  {
    name: "Showroom Design",
    parent: "commercial-interior-design",
    tagline: "Give each product room to be understood.",
    summary:
      "Showroom spaces that support product inspection, comparison, demonstration and conversations with customers.",
    approach:
      "We consider how products need to be seen and tested, not only how they look in a display. Demonstration space, consultation areas and lighting are developed around the scale and character of the collection.",
    scope: [
      "Product display and comparison zones",
      "Demonstration and consultation areas",
      "Display lighting concepts",
      "Customer and staff circulation",
    ],
    focus: [
      {
        title: "Product scale",
        text: "Display spacing responds to the actual dimensions and use of the products.",
      },
      {
        title: "Consultation",
        text: "Seating and discussion points let visitors pause without blocking the showroom route.",
      },
    ],
  },
  {
    name: "Boutique Design",
    parent: "commercial-interior-design",
    tagline: "An intimate expression of a distinct brand.",
    summary:
      "Boutique interiors with curated displays, fitting or consultation areas and a coherent material identity.",
    approach:
      "The brand's collection and service style set the direction. We develop a measured display rhythm, consider privacy where needed and select lighting and finishes that support the merchandise rather than overpower it.",
    scope: [
      "Curated display layouts",
      "Fitting or consultation area planning",
      "Custom display and storage concepts",
      "Brand-led lighting and material palettes",
    ],
    focus: [
      {
        title: "Display rhythm",
        text: "Open space and merchandise groupings give the collection room to stand out.",
      },
      {
        title: "Personal service",
        text: "Staff interaction and fitting privacy are incorporated into the customer journey.",
      },
    ],
  },
  {
    name: "Liquor & Wine Shop Interiors",
    parent: "commercial-interior-design",
    tagline: "Clear displays, considered browsing.",
    summary:
      "Liquor and wine retail interiors organised around bottle displays, category visibility, billing and secure stock handling.",
    approach:
      "We plan shelving and browsing routes around the product range and the available footprint. Display loads, lighting exposure and stock operations are discussed during detailing; licensing and regulatory requirements remain subject to confirmation by the operator.",
    scope: [
      "Bottle shelving and category zoning",
      "Billing and stock storage layouts",
      "Display lighting and material selection",
      "Fixture detailing and supplier coordination",
    ],
    focus: [
      {
        title: "Shelf use",
        text: "Shelf depths, heights and access are reviewed against the intended bottle range.",
      },
      {
        title: "Operational limits",
        text: "Storage conditions and applicable operating requirements must be confirmed before execution.",
      },
    ],
  },
  {
    name: "Brand Experience Spaces",
    parent: "commercial-interior-design",
    tagline: "Translate identity into a spatial experience.",
    summary:
      "Brand-led interiors that connect a visitor journey, product storytelling, materials and moments of interaction.",
    approach:
      "We start with the brand's message and what visitors should encounter. The spatial sequence, display points and tactile material choices are developed together so the space communicates through more than a logo on a wall.",
    scope: [
      "Visitor journey and spatial storytelling",
      "Product and interaction zones",
      "Brand-led material concepts",
      "Display and lighting coordination",
    ],
    focus: [
      {
        title: "Sequence",
        text: "The order of encounters is planned to make the experience coherent.",
      },
      {
        title: "Physical identity",
        text: "Form, texture and colour express the brand through the space itself.",
      },
    ],
  },
  {
    name: "Hotel Interior Design",
    parent: "hospitality-interior-design",
    tagline: "A coherent guest experience, from arrival to rest.",
    summary:
      "Hotel interior concepts that consider arrival, guest rooms, shared areas, service movement and material durability.",
    approach:
      "We look at the guest journey alongside housekeeping and service needs. Room layouts, public spaces and finish palettes are developed as a connected experience, with specialist systems and statutory requirements coordinated within the agreed scope.",
    scope: [
      "Lobby and guest arrival concepts",
      "Guest room furniture and finish planning",
      "Shared hospitality area design",
      "Housekeeping and service flow coordination",
    ],
    focus: [
      {
        title: "Repeatable details",
        text: "Guest room details are considered for consistent use and practical maintenance.",
      },
      {
        title: "Guest and service routes",
        text: "Operational movement is planned without letting it dominate the guest experience.",
      },
    ],
  },
  {
    name: "Restaurant Interior Design",
    parent: "hospitality-interior-design",
    tagline: "An atmosphere that works through every service.",
    summary:
      "Restaurant interiors balancing seating, ambience, guest circulation and service requirements.",
    approach:
      "The dining format and service pattern establish the layout. We consider table spacing, waiting, lighting and acoustic comfort together, while kitchen and specialist service requirements are coordinated with the relevant teams.",
    scope: [
      "Dining and seating arrangements",
      "Guest and service circulation",
      "Lighting and material concepts",
      "Service station and back-of-house coordination",
    ],
    focus: [
      {
        title: "Seating mix",
        text: "Tables and seating types respond to the intended dining experience, not only a capacity target.",
      },
      {
        title: "Service flow",
        text: "Staff routes and service points are planned to reduce conflict with guest movement.",
      },
    ],
  },
  {
    name: "Café Interior Design",
    parent: "hospitality-interior-design",
    tagline: "A place to pause, gather and return.",
    summary:
      "Café interiors with an inviting seating mix, clear order and collection points, and materials suited to everyday use.",
    approach:
      "We study whether guests come for a quick takeaway, a conversation or a longer stay. Counter operations, queues and seating are arranged together, with lighting and tactile finishes giving the café its character.",
    scope: [
      "Counter, queue and collection layouts",
      "Flexible café seating arrangements",
      "Display and menu position planning",
      "Lighting and hard-wearing finish palettes",
    ],
    focus: [
      {
        title: "Order flow",
        text: "Ordering and collection points are arranged so queues do not spill through seating.",
      },
      {
        title: "Different stays",
        text: "Furniture choices accommodate both brief visits and longer conversations.",
      },
    ],
  },
  {
    name: "Clinic Interior Design",
    parent: "commercial-interior-design",
    tagline: "Calm interiors with practical separation.",
    summary:
      "Clinic interiors that consider waiting, consultation privacy, staff movement and easy-to-maintain surfaces.",
    approach:
      "The practitioner defines the clinical activities and equipment requirements. We develop the interior layout around those needs, separating public and private areas; clinical standards, approvals and specialist systems must be verified by the appropriate professionals.",
    scope: [
      "Reception and waiting area planning",
      "Consultation room interior layouts",
      "Storage and staff circulation",
      "Cleanable finishes and lighting concepts",
    ],
    focus: [
      {
        title: "Privacy",
        text: "Consultation areas and waiting routes are arranged with discretion in mind.",
      },
      {
        title: "Clinical requirements",
        text: "Medical equipment and applicable clinical requirements guide the interior coordination, not the other way around.",
      },
    ],
  },
  {
    name: "Spa Interior Design",
    parent: "hospitality-interior-design",
    tagline: "A quieter journey through a treatment space.",
    summary:
      "Spa interiors focused on treatment privacy, transitions, subdued lighting and materials suited to moisture and cleaning.",
    approach:
      "We consider arrival, changing and treatment as a sequence. Room layouts and lighting are shaped around the operator's treatment requirements, with wet-area services and technical needs reviewed alongside the interior details.",
    scope: [
      "Arrival and treatment room planning",
      "Changing and storage arrangements",
      "Ambient lighting and finish palettes",
      "Wet-area and service coordination",
    ],
    focus: [
      {
        title: "Transitions",
        text: "The route between reception and treatment spaces supports privacy and a calmer pace.",
      },
      {
        title: "Moisture",
        text: "Surface choices respond to where water, steam and frequent cleaning are expected.",
      },
    ],
  },
  {
    name: "Salon Interior Design",
    parent: "commercial-interior-design",
    tagline: "A working salon with a considered identity.",
    summary:
      "Salon interiors that coordinate styling stations, mirrors, washing areas, retail display and staff workflow.",
    approach:
      "We map the services offered and the equipment each needs. Station spacing, mirror lighting and washing points are planned together so the customer experience and the staff's working sequence fit the same layout.",
    scope: [
      "Styling station and mirror layouts",
      "Wash and treatment area planning",
      "Product display and concealed storage",
      "Lighting and service-point coordination",
    ],
    focus: [
      {
        title: "Station spacing",
        text: "Staff need space to work around each chair without obstructing neighbouring stations.",
      },
      {
        title: "Mirror lighting",
        text: "Light placement is considered for clear, comfortable visibility during styling.",
      },
    ],
  },
  {
    name: "Wellness Space Interiors",
    parent: "hospitality-interior-design",
    tagline: "Space for movement, focus and a slower rhythm.",
    summary:
      "Wellness interiors planned around the intended activities, personal space, storage and a restrained atmosphere.",
    approach:
      "The activities and group sizes determine the room's clear floor area. We develop circulation, storage and material choices around those uses, considering lighting, acoustic comfort and transitions between active and quieter areas.",
    scope: [
      "Activity and clear floor area planning",
      "Changing and equipment storage",
      "Quiet and shared area zoning",
      "Lighting and material concepts",
    ],
    focus: [
      {
        title: "Usable floor",
        text: "Equipment, people and circulation are accounted for within the activity area.",
      },
      {
        title: "Sensory balance",
        text: "Light, sound and texture support the intended atmosphere without visual clutter.",
      },
    ],
  },
  {
    name: "Bespoke Furniture Design",
    parent: "furniture-selection",
    tagline: "A piece developed for one particular space.",
    summary:
      "Bespoke furniture concepts shaped around dimensions, comfort, material character and a specific design need.",
    approach:
      "We define the role of the piece before developing proportions and details. Material samples, construction discussions and fabrication drawings help translate the concept into a brief that can be reviewed with the maker.",
    scope: [
      "Furniture concept and proportion studies",
      "Material and upholstery selection",
      "Detail and fabrication coordination",
      "Placement within the room",
    ],
    focus: [
      {
        title: "Purpose",
        text: "The piece is designed around the activity and space it serves rather than novelty alone.",
      },
      {
        title: "Making",
        text: "Joints, support and fabrication limitations are discussed with the maker before production.",
      },
    ],
  },
  {
    name: "Custom Furniture & Joinery",
    parent: "furniture-selection",
    tagline: "Built-in details that belong to the architecture.",
    summary:
      "Custom joinery and furniture planning for storage, wall units and fitted elements that respond to actual site dimensions.",
    approach:
      "We work from measured conditions to develop cabinetry, internal arrangements and visible details together. Hardware, adjacent finishes and access for installation are coordinated before the work moves to fabrication.",
    scope: [
      "Built-in cabinet and wall unit design",
      "Internal storage arrangements",
      "Joinery, hardware and finish details",
      "Site measurement and fabrication coordination",
    ],
    focus: [
      {
        title: "Site fit",
        text: "Wall irregularities and service points are considered in the final detailing.",
      },
      {
        title: "Junctions",
        text: "How cabinetry meets floors, walls and neighbouring materials is resolved deliberately.",
      },
    ],
  },
  {
    name: "Material & Finish Selection",
    parent: "furniture-selection",
    tagline: "A palette chosen for appearance and everyday use.",
    summary:
      "Material and finish selection that balances texture, colour, maintenance and suitability for each surface.",
    approach:
      "We review samples in relation to one another and to the light in the space. The choices consider where each finish will be used, how it will be cleaned and what installation or maintenance it may require.",
    scope: [
      "Coordinated material and finish palettes",
      "Sample review and combinations",
      "Surface suitability discussions",
      "Specification and supplier coordination",
    ],
    focus: [
      {
        title: "Real samples",
        text: "Texture and tone are reviewed beyond a screen image wherever samples are available.",
      },
      {
        title: "Appropriate use",
        text: "Wear, moisture and cleaning requirements vary between surfaces and inform the selection.",
      },
    ],
  },
  {
    name: "Decorative Lighting Design",
    parent: "furniture-selection",
    tagline: "Light as a considered part of the composition.",
    summary:
      "Decorative lighting concepts that coordinate pendant, wall and accent fixtures with furniture, scale and ambience.",
    approach:
      "Fixture choices begin with the room's proportions and the effect the light should create. We check placement against furniture and sightlines, then coordinate mounting, switching and technical requirements with the relevant installer.",
    scope: [
      "Decorative fixture selection",
      "Pendant and wall light placement",
      "Accent and ambient lighting concepts",
      "Mounting and switching coordination",
    ],
    focus: [
      {
        title: "Scale and height",
        text: "A fixture's size and drop are checked against tables, walkways and the surrounding room.",
      },
      {
        title: "Light quality",
        text: "Glare and colour temperature are discussed alongside the fixture's appearance.",
      },
    ],
  },
  {
    name: "Colour Consultation",
    parent: "furniture-selection",
    tagline: "Colour in conversation with light and material.",
    summary:
      "Interior colour consultation that relates wall tones, existing furniture, finishes and the changing light of a room.",
    approach:
      "We begin with the elements that will remain and the atmosphere you prefer. Candidate tones are assessed as a palette, with on-site samples recommended before a final paint choice is made.",
    scope: [
      "Room and whole-interior colour palettes",
      "Coordination with existing furnishings",
      "Accent and neutral tone studies",
      "Paint sample and finish review",
    ],
    focus: [
      {
        title: "Changing light",
        text: "Daylight and artificial lighting can shift the appearance of the same colour.",
      },
      {
        title: "Continuity",
        text: "Adjoining rooms are considered together so transitions feel intentional.",
      },
    ],
  },
  {
    name: "Interior Styling & Décor",
    parent: "furniture-selection",
    tagline: "The final layer, without the excess.",
    summary:
      "Interior styling that brings art, textiles, objects and smaller furnishings into a coherent composition.",
    approach:
      "We look at what the room already has before proposing additions. Scale, texture and personal meaning guide the selection, with arrangements that leave the space comfortable to use rather than crowded with objects.",
    scope: [
      "Art and decorative object curation",
      "Textile and soft furnishing selection",
      "Shelf and surface compositions",
      "Smaller furniture and accessory placement",
    ],
    focus: [
      {
        title: "Personal character",
        text: "Existing objects and preferences can form the starting point of the composition.",
      },
      {
        title: "Restraint",
        text: "Negative space matters as much as the objects placed within it.",
      },
    ],
  },
  {
    name: "3D Interior Visualisation",
    parent: "space-planning",
    tagline: "Understand a design before it takes shape on site.",
    summary:
      "3D interior visualisation used to discuss spatial relationships, proposed finishes and the direction of an interior concept.",
    approach:
      "We work from the agreed layout and design direction to develop views for review. The images help compare choices and communicate intent; they are representations, not promises of identical lighting, material appearance or finished results.",
    scope: [
      "Concept views from agreed layouts",
      "Furniture and spatial composition studies",
      "Proposed material visualisation",
      "Design review and agreed revisions",
    ],
    focus: [
      {
        title: "Design intent",
        text: "Views support discussion of scale, placement and palette before execution decisions.",
      },
      {
        title: "Representation",
        text: "Actual samples and site conditions remain essential alongside rendered images.",
      },
    ],
  },
  {
    name: "Interior Working Drawings",
    parent: "space-planning",
    tagline: "Clear information between design and site.",
    summary:
      "Interior working drawings that communicate agreed layouts, elevations, dimensions and relevant details for execution coordination.",
    approach:
      "Approved concepts are translated into a coordinated drawing set for the agreed scope. We clarify dimensions and junctions, with site verification and relevant specialist information discussed before the drawings are used for fabrication or installation.",
    scope: [
      "Dimensioned interior layouts",
      "Interior elevations and details",
      "Joinery and finish coordination",
      "Drawing revisions within agreed scope",
    ],
    focus: [
      {
        title: "Consistency",
        text: "Plans, elevations and details need to communicate the same design decisions.",
      },
      {
        title: "Verification",
        text: "Site dimensions and specialist inputs are checked before execution proceeds.",
      },
    ],
  },
  {
    name: "BOQ & Material Specifications",
    parent: "turnkey-interior-execution",
    tagline: "A clearer basis for discussing scope and cost.",
    summary:
      "Bills of quantities and material specifications that organise proposed work, quantities and finish information for project review.",
    approach:
      "We connect the agreed design with an itemised description of the intended work. Quantities, material choices and exclusions are recorded so quotations can be discussed on a more consistent basis; final costs depend on scope, suppliers and site conditions.",
    scope: [
      "Itemised work descriptions",
      "Proposed material specifications",
      "Quantity and scope coordination",
      "Quotation and exclusion review",
    ],
    focus: [
      {
        title: "Comparable scope",
        text: "Clear descriptions help distinguish differences between supplier quotations.",
      },
      {
        title: "Assumptions",
        text: "Allowances, exclusions and unconfirmed quantities are made visible for review.",
      },
    ],
  },
  {
    name: "Renovation & Remodelling",
    parent: "turnkey-interior-execution",
    tagline: "Reconsider how an existing space works.",
    summary:
      "Renovation and remodelling planning for interiors that need layout changes, updated services or a coordinated material refresh.",
    approach:
      "We assess existing conditions and define the reason for each proposed change. Removal, retention and new work are coordinated in a staged scope; structural changes and approvals require the appropriate specialist review and are not assumed to be included.",
    scope: [
      "Existing-space and change assessment",
      "Proposed interior layout revisions",
      "Retain, remove and replace schedules",
      "Service and execution sequencing",
    ],
    focus: [
      {
        title: "Extent of change",
        text: "A surface refresh and a layout intervention carry different site and coordination needs.",
      },
      {
        title: "Specialist review",
        text: "Structural or statutory matters must be reviewed by the relevant qualified professionals.",
      },
    ],
  },
  {
    name: "Site Coordination",
    parent: "turnkey-interior-execution",
    tagline: "Keep drawings, decisions and work connected.",
    summary:
      "Interior site coordination that brings design information, vendor discussions and on-ground execution requirements together.",
    approach:
      "We establish the agreed scope and the information each trade needs. Site queries, interfaces and finish details are reviewed as work progresses, with decisions communicated to the relevant parties rather than left to assumption.",
    scope: [
      "Drawing and specification coordination",
      "Vendor and trade interface discussions",
      "Site queries and detail reviews",
      "Progress and handover coordination",
    ],
    focus: [
      {
        title: "Interfaces",
        text: "Work that meets another trade's installation is reviewed at the junction.",
      },
      {
        title: "Decisions",
        text: "Changes and unresolved details are discussed before they become site rework.",
      },
    ],
  },
];
