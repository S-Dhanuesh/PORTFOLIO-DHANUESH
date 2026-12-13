export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: string;
  githubUrl: string;
  liveUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Database" | "Tools";
  accent: string;
  items: string[];
}

export const PROFILE = {
  name: "Dhanuesh S",
  firstName: "Dhanuesh",
  role: "Software Engineer | Full Stack Developer",
  cyclingRoles: [
    "Full Stack Developer",
    "Frontend Engineer",
    "Backend Developer",
  ],
  subtitle: "I build digital experiences that live beyond the screen.",
  about:
    "I'm a Software Engineer at Matrimony.com and a 2025 B.E. Computer Science and Engineering graduate. I specialize in designing scalable backend APIs with Node.js, NestJS, and GraphQL, paired with responsive, high-craft frontends in React, Next.js, Angular, and Ionic.",
  aboutSecondary:
    "I'm passionate about clean architecture, relational database modeling with PostgreSQL and MySQL, and crafting fluid user interfaces that feel effortless.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "dhanuesh4302@gmail.com",
  github: "https://github.com",
  linkedin: "https://www.linkedin.com/in/dhanuesh-s-a9a549250",
};

export const SKILLS: SkillGroup[] = [
  {
    category: "Frontend",
    accent: "#38bdf8",
    items: [
      "Angular",
      "React",
      "Next.js",
      "Ionic",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    accent: "#818cf8",
    items: ["Node.js", "NestJS", "Express.js", "GraphQL", "REST APIs"],
  },
  {
    category: "Database",
    accent: "#22d3ee",
    items: ["PostgreSQL", "MySQL", "TypeORM", "Prisma"],
  },
  {
    category: "Tools",
    accent: "#c084fc",
    items: ["Jest", "Unit Testing", "Git", "GitHub", "SonarQube"],
  },
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Software Engineer",
    company: "Matrimony.com",
    period: "October 2025 – Present",
    location: "Chennai",
    highlights: [
      "Developed and maintained GraphQL APIs using Node.js, NestJS, PostgreSQL, and MySQL.",
      "Worked on Angular and Ionic frontend development, implementing Figma designs and API integrations.",
      "Worked with TypeORM, Prisma, Jest, and Git for database operations, testing, and collaborative development.",
      "Contributed to BharatMatrimony and Community Matrimony projects.",
    ],
    tech: ["Node.js", "NestJS", "GraphQL", "Angular", "Ionic", "PostgreSQL", "MySQL", "TypeORM", "Prisma", "Jest"],
  },
  {
    role: "Product Engineer Intern",
    company: "Matrimony.com",
    period: "July 2025 – September 2025",
    location: "Chennai",
    highlights: [
      "Developed and maintained RESTful APIs for the Payment Orchestration Platform using Node.js and PostgreSQL.",
      "Implemented event-driven, asynchronous workflows using Apache Kafka.",
      "Authored unit test cases using Jest, improving code coverage and production stability.",
      "Collaborated with cross-functional teams to identify issues and reduce payment failures.",
    ],
    tech: ["Node.js", "PostgreSQL", "REST APIs", "Apache Kafka", "Jest"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "personal-finance-manager",
    title: "Personal Finance Manager",
    description:
      "Full-stack personal finance application built with Angular, Node.js, TypeScript, and MySQL.",
    tags: ["Angular", "Node.js", "TypeScript", "MySQL"],
    accent: "#38bdf8",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "restaurant-ordering-app",
    title: "Restaurant Ordering Application",
    description:
      "End-to-end restaurant ordering platform powered by Angular, Node.js, and MySQL.",
    tags: ["Angular", "Node.js", "MySQL"],
    accent: "#818cf8",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio",
    description:
      "Futuristic, animation-loaded developer portfolio crafted with Next.js, TypeScript, and Framer Motion.",
    tags: ["Next.js", "TypeScript", "Framer Motion"],
    accent: "#22d3ee",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];
