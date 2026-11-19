// Shared data for N&M Engineering Services & Construction

export const projects = [
  {
    id: 1,
    title: "Modern Tropical Home",
    status: "Completed",
    location: "Rambukkana",
    description:
      "A contemporary tropical residence designed for cross-ventilation, shaded verandas, and year-round indoor-outdoor comfort.",
    image: "/Image/Projects/project-1.webp",
    category: "New Build",
    scope: "Architectural Design & Full Construction",
  },
  {
    id: 2,
    title: "Two-Storey Residence",
    status: "Completed",
    location: "Kegalle",
    description:
      "A thoughtfully proportioned two-storey family home maximizing natural daylight and privacy on a compact residential plot.",
    image: "/Image/Projects/project-2.webp",
    category: "New Build",
    scope: "House Plans, Structural Engineering & Build",
  },
  {
    id: 3,
    title: "Compact Family Home",
    status: "Ongoing",
    location: "Kegalle Area",
    description:
      "A space-efficient family layout built around practical daily circulation, open living areas, and long-term durability.",
    image: "/Image/Projects/project-3.webp",
    category: "New Build",
    scope: "Custom Planning & On-Site Construction",
  },
  {
    id: 4,
    title: "Hillside Structural Extension",
    location: "Mawanella",
    category: "Renovation",
    status: "Ongoing",
    description:
      "A carefully engineered structural expansion integrating an elevated viewing terrace and modernized living wing into an existing home.",
    image: "/Image/Services/Renovation.webp",
    scope: "Structural Reinforcement & Extension",
  },
  {
    id: 5,
    title: "Courtyard Residence & Garden",
    location: "Rambukkana",
    category: "Design & Build",
    status: "Completed",
    description:
      "A private family residence where interior living spaces open seamlessly onto a landscaped courtyard and shaded perimeter garden.",
    image: "/Image/Services/Landscaping.webp",
    scope: "End-to-End Design, Build & Landscaping",
  },
  {
    id: 6,
    title: "Contemporary Family Villa",
    location: "Kandy Road, Kegalle",
    category: "Design & Build",
    status: "Ongoing",
    description:
      "An architectural residence planned with 3D spatial modeling and full BOQ cost control from initial foundation to roof structure.",
    image: "/Image/Services/3D.webp",
    scope: "3D Visualization, BOQ & Turnkey Build",
  },
];

export const services = [
  {
    id: 1,
    slug: "design-build",
    title: "Design & Build",
    shortDesc: "Complete end-to-end project support from planning to handover.",
    fullDesc:
      "Our comprehensive Design & Build package ensures a seamless transition from your initial ideas directly into hard architecture. We handle the architectural drafting, structural engineering, council approvals, and the complete on-site construction, providing a single point of accountability throughout the entire lifecycle of your home.",
    features: [
      "Architectural Drafting",
      "Structural Engineering",
      "Full Construction Pipeline",
      "Single-point Accountability",
    ],
    icon: "design",
    image: "/Image/Services/D&B.webp",
  },
  {
    id: 2,
    slug: "house-plans",
    title: "House Plans",
    shortDesc:
      "Practical plans designed around your land, lifestyle and budget.",
    fullDesc:
      "Great construction starts with grounded, practical plans. We focus heavily on space-efficiency, natural light, and structural integrity. Whether working with massive estate lots or compact urban spaces, our floor plans are meticulously designed to maximize utility and perfectly match your family's daily lifestyle.",
    features: [
      "Custom Layout Planning",
      "Space Utilization Optimization",
      "Vastu/Fengshui Compliance Available",
      "Council Approval Packages",
    ],
    icon: "build",
    image: "/Image/Services/Plan.webp",
  },
  {
    id: 3,
    slug: "3d-visualization",
    title: "3D Visualization",
    shortDesc: "Realistic 3D views to help you understand your future space.",
    fullDesc:
      "Remove the guesswork before breaking ground. Our 3D visualization services allow you to virtually walk through your future home. We render accurate exterior facades, interior layouts, lighting simulations, and material finishes so you can make confident decisions before purchasing any physical materials.",
    features: [
      "Photorealistic Rendering",
      "Material & Lighting Simulation",
      "Virtual Walkthroughs",
      "Exterior & Interior Perspectives",
    ],
    icon: "3d",
    image: "/Image/Services/3D.webp",
  },
  {
    id: 4,
    slug: "renovation",
    title: "Renovation",
    shortDesc: "Upgrade and improve existing homes and spaces.",
    fullDesc:
      "Need to modernize an aging space or add another wing to your home? We execute complex structural renovations and vertical/horizontal extensions. We specialize in safely integrating modern architectural frameworks with existing foundational structures without compromising the integrity of your home.",
    features: [
      "Vertical Extensions",
      "Structural Reinforcement",
      "Interior Modernization",
      "Space Repurposing",
    ],
    icon: "renovation",
    image: "/Image/Services/Renovation.webp",
  },
  {
    id: 5,
    slug: "boq-estimation",
    title: "BOQ & Estimation",
    shortDesc: "Clear quantities and cost estimates for better planning.",
    fullDesc:
      "Financial predictability is critical in construction. We provide completely transparent, highly accurate Bills of Quantities (BOQ) and meticulous cost estimations. Knowing the exact volume of materials and projected labor costs protects you from unexpected expenses and helps secure bank approvals easily.",
    features: [
      "Material Quantification",
      "Labor Cost Projection",
      "Bank Loan Documentation",
      "Transparent Budgeting",
    ],
    icon: "boq",
    image: "/Image/Services/BOQ.webp",
  },
  {
    id: 6,
    slug: "landscaping",
    title: "Landscaping",
    shortDesc: "Complete the space around your home.",
    fullDesc:
      "A well-designed home extends beyond its walls. We help plan practical outdoor spaces that complement the home and make better use of the surrounding environment, ensuring a cohesive architectural flow.",
    features: [
      "Garden Planning",
      "Outdoor Space Optimization",
      "Hardscaping Concepts",
      "Property Cohesion",
    ],
    icon: "design",
    image: "/Image/Services/Landscaping.webp",
  },
];

export const values = [
  {
    title: "Honest Communication",
    description:
      "We keep things clear, simple and transparent from start to finish. You always know what's happening with your project.",
    icon: "chat",
  },
  {
    title: "Practical Design",
    description:
      "Good design should look nice and be easy to build. We focus on designs that work in real life, not just on paper.",
    icon: "design",
  },
  {
    title: "Quality Workmanship",
    description:
      "We take pride in doing things properly, with care and responsibility at every step of the construction process.",
    icon: "quality",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "We listen to your ideas, needs, and budget.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "We create practical designs and a clear plan.",
  },
  {
    number: "03",
    title: "Estimate",
    description: "We provide a transparent estimate and scope.",
  },
  {
    number: "04",
    title: "Build",
    description: "We build with care, quality, and regular updates.",
  },
  {
    number: "05",
    title: "Handover",
    description: "We hand over a space you'll be proud to live in.",
  },
];
