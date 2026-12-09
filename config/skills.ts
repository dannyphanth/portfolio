import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "Typescript",
    description:
      "Build typed full-stack apps; my main language on CraftPortal and Forge.",
    rating: 5,
    icon: Icons.typescript,
  },
  {
    name: "React",
    description:
      "Build component-driven UIs, from client dashboards to shared component libraries.",
    rating: 5,
    icon: Icons.react,
  },
  {
    name: "Next.js",
    description:
      "Ship full-stack apps with routing, API routes, and server rendering.",
    rating: 5,
    icon: Icons.nextjs,
  },
  {
    name: "Javascript",
    description:
      "Write the frontend and Node.js code behind most of my web work.",
    rating: 5,
    icon: Icons.javascript,
  },
  {
    name: "Python",
    description:
      "My first language; I use it for problem solving, data work, and tooling.",
    rating: 4,
    icon: Icons.python,
  },
  {
    name: "C++",
    description:
      "Write object-oriented, concurrent code, like the mission logic in my drone ground control system.",
    rating: 4,
    icon: Icons.cplusplus,
  },
  {
    name: "Qt",
    description:
      "Build cross-platform desktop GUIs with Qt and QML for real-time operator tools.",
    rating: 4,
    icon: Icons.qt,
  },
  {
    name: "Node.js",
    description:
      "Run server-side JavaScript for APIs and backend services.",
    rating: 4,
    icon: Icons.nodejs,
  },
  {
    name: "PostgreSQL",
    description:
      "Design relational schemas, write SQL, and add row-level security and pgvector search.",
    rating: 4,
    icon: Icons.postgresql,
  },
  {
    name: "Supabase",
    description:
      "Build on Postgres, Auth, Storage, and Edge Functions as a full backend.",
    rating: 4,
    icon: Icons.supabase,
  },
  {
    name: "express.js",
    description:
      "Build REST APIs quickly on Node.js.",
    rating: 4,
    icon: Icons.express,
  },
  {
    name: "Material UI",
    description:
      "Build consistent interfaces with MUI components and theming.",
    rating: 4,
    icon: Icons.mui,
  },
  {
    name: "Git",
    description:
      "Work in branches and pull requests with code review and CI.",
    rating: 4,
    icon: Icons.git,
  },
  {
    name: "HTML 5",
    description:
      "Write semantic, accessible markup.",
    rating: 4,
    icon: Icons.html5,
  },
  {
    name: "CSS 3",
    description:
      "Build responsive layouts that work across devices.",
    rating: 4,
    icon: Icons.css3,
  },
  {
    name: "MongoDB",
    description:
      "Model and query document data in MERN applications.",
    rating: 3,
    icon: Icons.mongodb,
  },
  {
    name: "Playwright",
    description:
      "Write end-to-end tests that cover real user flows.",
    rating: 3,
    icon: Icons.playwright,
  },
  {
    name: "Vitest",
    description:
      "Write fast unit tests for TypeScript code.",
    rating: 3,
    icon: Icons.vitest,
  },
  {
    name: "Storybook",
    description:
      "Develop and document reusable UI components in isolation.",
    rating: 3,
    icon: Icons.storybook,
  },
  {
    name: "Vite",
    description:
      "Build and bundle modern frontend apps.",
    rating: 3,
    icon: Icons.vite,
  },
  {
    name: "Docker",
    description:
      "Containerize apps for consistent local and deployed environments.",
    rating: 3,
    icon: Icons.docker,
  },
  {
    name: "Azure",
    description:
      "Deploy web apps and API services to Azure.",
    rating: 3,
    icon: Icons.azure,
  },
  {
    name: "OpenAI",
    description:
      "Integrate LLM APIs and embeddings into real product features.",
    rating: 3,
    icon: Icons.openai,
  },
  {
    name: "SQL",
    description:
      "Write queries for analysis and app data, from Oracle Spatial at the AnDackaThon to Postgres row-level security policies.",
    rating: 4,
    icon: Icons.sql,
  },
  {
    name: "Java",
    description:
      "Object-oriented programming and data structures through my CS coursework.",
    rating: 3,
    icon: Icons.java,
  },
  {
    name: "Claude API",
    description:
      "Stream Claude responses into product features, like Forge's Ask AI.",
    rating: 3,
    icon: Icons.claude,
  },
  {
    name: "PyTorch",
    description:
      "Train and experiment with machine learning models.",
    rating: 2,
    icon: Icons.pytorch,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
