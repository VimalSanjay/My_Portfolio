export const worlds = [
  {
    id: "graphic-design",
    title: "Graphic Design",
    color: "#2454FF",
    verb: "I create brands.",
    description:
      "From the first mark to the final campaign, a visual identity needs a language of its own.",
    card: "Branding · Visual Identity · Campaigns · Packaging · Creative Systems",
    categories: [
      { slug: "branding", name: "Branding" },
      { slug: "digital-creatives", name: "Digital Creatives" },
    ],
  },
  {
    id: "product-design",
    title: "Product Design",
    color: "#8254EF",
    verb: "I design products.",
    description:
      "Research, flows and interfaces that give complex products a clear, human rhythm.",
    card: "UX Research · Wireframes · UI Design · Prototypes · Design Systems",
    categories: [],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    color: "#00B5A5",
    verb: "I engineer solutions.",
    description:
      "Applications, data systems and AI integrations built around the people who use them.",
    card: "AI & RAG · Application Development · Full-Stack Engineering · Data Engineering · Scalable Systems",
    categories: [
      { slug: "ai-rag", name: "AI & RAG" },
      { slug: "mobile-applications", name: "Mobile Applications" },
      { slug: "full-stack", name: "Full-Stack" },
      { slug: "data-engineering", name: "Data Engineering" },
    ],
  },
] as const;
export type Domain = (typeof worlds)[number]["id"];
export type World = (typeof worlds)[number];
export const domainPath = (id: Domain) => "/work/" + id;
export const techAreas: Record<
  string,
  { summary: string; topics: string[]; flow: string[] }
> = {
  "ai-rag": {
    summary:
      "Connecting language models to a retrieval layer so an answer can be traced back to its source material.",
    topics: [
      "LLM integration",
      "Retrieval-augmented generation",
      "Claude API",
      "Prompt engineering",
      "Responsible AI controls",
    ],
    flow: [
      "Source documents",
      "Retrieval",
      "Model context",
      "Grounded response",
    ],
  },
  "mobile-applications": {
    summary:
      "Cross-platform application interfaces, API integration and testing across the mobile lifecycle.",
    topics: [
      "React Native",
      "Mobile architecture",
      "REST APIs",
      "Appium",
      "Detox",
    ],
    flow: ["Interaction", "App state", "API request", "View update"],
  },
  "full-stack": {
    summary:
      "From a React interface to a transactional backend, each boundary has a clear responsibility.",
    topics: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
    ],
    flow: ["React client", "REST endpoint", "Service layer", "Persistence"],
  },
  "data-engineering": {
    summary:
      "Ingestion, concurrent processing and storage for data-driven applications.",
    topics: ["Python", "SQL", "Concurrent processing", "PostgreSQL", "Redis"],
    flow: ["Ingestion", "Processing", "Storage", "Query"],
  },
};
