/** Owner-supplied profile and evidence-backed public copy. Review notes are in docs/content-review.md. */
export type ProfileDomain =
  "graphic-design" | "product-design" | "software-engineering";

export const profile = {
  name: "Vimal Sanjay",
  title: "Multidisciplinary Designer & Software Engineer",
  location: "Dindigul, Tamil Nadu, India",
  education: {
    degree: "B.E. Computer Science and Engineering",
    college: "NPR College of Engineering and Technology",
    grade: "8.00 / 10",
    date: "May 2026",
  },
};

type Experience = {
  organization: string;
  summary: string;
  period: string | null;
  discipline: ProfileDomain;
};

/** A period belongs to the activity described. An omitted period awaits confirmation. */
export const experience: Experience[] = [
  {
    organization: "OS2 Studio",
    summary: "Graphic and UI/UX design for a studio website.",
    period: null,
    discipline: "product-design",
  },
  {
    organization: "Simpery Pvt. Ltd.",
    summary: "Launch posters and social creatives for the Simpery app.",
    period: null,
    discipline: "graphic-design",
  },
  {
    organization: "Freelance",
    summary:
      "Brand identities, print collateral and interfaces for mobile and web.",
    period: "January – April 2025",
    discipline: "graphic-design",
  },
];

export const contact: { label: string; href: string }[] = [
  { label: "WhatsApp", href: "https://wa.me/916382671155" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vimalsanjay" },
  { label: "GitHub", href: "https://github.com/VimalSanjay" },
  { label: "Instagram", href: "https://www.instagram.com/vimalsanjay25/" },
];

type SkillGroup = { domain: ProfileDomain; title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    domain: "graphic-design",
    title: "Identity & direction",
    skills: [
      "Brand Strategy",
      "Brand Identity",
      "Logo Design",
      "Packaging Design",
      "Typography",
      "Visual Communication",
      "Creative Direction",
    ],
  },
  {
    domain: "graphic-design",
    title: "Campaigns & production",
    skills: [
      "Advertising",
      "Digital Creatives",
      "Motion Graphics",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
  {
    domain: "product-design",
    title: "Research & interaction",
    skills: [
      "End-to-End Product Design",
      "UX Research",
      "User-Centered Design",
      "Interaction Design",
      "Information Architecture",
      "User Flows",
      "Usability Principles",
    ],
  },
  {
    domain: "product-design",
    title: "Interfaces & systems",
    skills: [
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Responsive UI",
      "Enterprise SaaS",
      "Figma",
      "FigJam",
    ],
  },
  {
    domain: "software-engineering",
    title: "Programming languages",
    skills: [
      "Java 17+",
      "JavaScript",
      "TypeScript",
      "Python",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    domain: "software-engineering",
    title: "Frontend",
    skills: [
      "React",
      "React Native",
      "React Hooks",
      "Context API",
      "Redux Toolkit",
      "Responsive Design",
      "CSS Grid",
      "Flexbox",
      "Semantic HTML",
      "Accessibility",
    ],
  },
  {
    domain: "software-engineering",
    title: "Backend",
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "API Versioning",
      "Dependency Injection",
      "Transactions",
      "Microservices",
    ],
  },
  {
    domain: "software-engineering",
    title: "Concurrency",
    skills: [
      "ExecutorService",
      "CompletableFuture",
      "ForkJoinPool",
      "Thread Safety",
      "Reactive Streams",
    ],
  },
  {
    domain: "software-engineering",
    title: "AI engineering",
    skills: [
      "LLM Integration",
      "RAG",
      "Claude API",
      "Prompt Engineering",
      "AI-Assisted Development",
      "Responsible AI Controls",
    ],
  },
  {
    domain: "software-engineering",
    title: "Testing",
    skills: [
      "JUnit",
      "Mockito",
      "EasyMock",
      "Pact",
      "Karate",
      "Jest",
      "React Testing Library",
      "Appium",
      "Detox",
      "TDD",
    ],
  },
  {
    domain: "software-engineering",
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Helm",
      "Jenkins",
      "GitLab CI/CD",
      "Gradle",
      "Maven",
      "SonarQube",
    ],
  },
  {
    domain: "software-engineering",
    title: "Data & storage",
    skills: [
      "MySQL",
      "PostgreSQL",
      "Redis",
      "Data Ingestion",
      "Data Pipelines",
      "Concurrent Processing",
    ],
  },
  {
    domain: "software-engineering",
    title: "Observability",
    skills: [
      "ELK Stack",
      "Splunk",
      "AppDynamics",
      "Micrometer",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
    ],
  },
];

type Resume = { domain: ProfileDomain; title: string; href: string | null };

/** Populate href only after adding and opening the corresponding PDF in public/resumes/. */
export const resumes: Resume[] = [
  { domain: "graphic-design", title: "Graphic Designer", href: null },
  { domain: "product-design", title: "Product Designer", href: null },
  { domain: "software-engineering", title: "Software Engineer", href: null },
];

/** Editorial draft records. Public routes, navigation and the sitemap exclude these. */
export const engineeringCandidates = [
  {
    title: "Enterprise Customer Portal",
    category: "full-stack",
    stack: ["React", "Spring Boot Microservices"],
    status: "draft",
  },
  {
    title: "High-Throughput Payments Processing Engine",
    category: "data-engineering",
    stack: ["Concurrent Java"],
    status: "draft",
  },
  {
    title: "React Native Mobile Banking Application",
    category: "mobile-applications",
    stack: ["React Native"],
    status: "draft",
  },
  {
    title: "AI-Assisted Engineering Productivity Platform",
    category: "ai-rag",
    stack: [],
    status: "draft",
  },
] as const;

export type SourceEmployment = {
  organization: string;
  source: "legacy portfolio" | "owner brief";
  recordedTitle: string | null;
  recordedPeriod: string | null;
  recordedDescription: string;
};

/** Exact owner wording for review. Keep these records separate from public summaries. */
export const sourceExperience: SourceEmployment[] = [
  {
    organization: "Freelance",
    source: "legacy portfolio",
    recordedTitle: "Freelance Graphic Designer",
    recordedPeriod: "Jan-2025 - Apr-2025",
    recordedDescription:
      "As a creative freelance designer, I’ve successfully delivered 30+ impactful logos and built strong brand identities for startups, creators, and businesses. My expertise spans graphic design, UI/UX design, and branding — combining aesthetics with strategy to craft meaningful visuals. From professional logos and posters to flyers, brochures, packaging, and social media content, I bring brands to life with design that communicates. I also design intuitive UI/UX for mobile and web apps using tools like Figma and Adobe XD, focusing on user experience, clean interfaces, and responsive layouts. With every project, I ensure originality, attention to detail, and designs that truly resonate.",
  },
  {
    organization: "Simpery",
    source: "legacy portfolio",
    recordedTitle: "Graphic Designer Intern",
    recordedPeriod: "Nov 2022 - Present",
    recordedDescription:
      "As a Graphic Design Intern at Simpery, I have been actively involved in creating visually engaging designs, including logos, social media creatives, and marketing materials. Collaborating closely with teams, I have contributed to developing user-friendly and aesthetically appealing designs that align with brand identity. Utilizing industry-standard tools, I have enhanced my skills in UI/UX principles and graphic design trends, ensuring high-quality and impactful visual storytelling. This internship has provided me with valuable hands-on experience, strengthening my ability to craft compelling designs that resonate with target audiences.",
  },
  {
    organization: "Oasis Infobyte",
    source: "legacy portfolio",
    recordedTitle: "Graphic Designer Intern",
    recordedPeriod: "May 2024 - Jun 2024",
    recordedDescription:
      "During my one-month internship at Oasis Infobyte, I gained hands-on experience in software development and data analysis. I collaborated on projects using agile methodologies, enhancing my teamwork and problem-solving skills. Mentorship from industry professionals deepened my understanding of real-world tech applications. This experience strengthened my technical knowledge and ignited my passion for continuous learning in technology.",
  },
  {
    organization: "OS2 Studio",
    source: "owner brief",
    recordedTitle: null,
    recordedPeriod: null,
    recordedDescription: "Graphic & UI/UX Design.",
  },
  {
    organization: "Simpery Pvt. Ltd.",
    source: "owner brief",
    recordedTitle: null,
    recordedPeriod: null,
    recordedDescription: "Product Design and Software Engineering experience.",
  },
  {
    organization: "Freelance",
    source: "owner brief",
    recordedTitle: null,
    recordedPeriod: null,
    recordedDescription:
      "Graphic Design, Product Design and Software Development.",
  },
];
