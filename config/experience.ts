import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "craftportal",
    position: "Software Engineer (Freelance)",
    company: "CraftPortal",
    location: "Remote",
    startDate: new Date("2026-09-01T12:00:00"),
    endDate: "Present",
    description: [
      "Building v2 of CraftPortal, a B2B platform a client's millwork shop already runs on in v1, as one of two engineers.",
      "Working in a TypeScript monorepo (React, Vite, Material UI, Turborepo) on Supabase, shipping through code-reviewed pull requests and GitHub Actions CI.",
    ],
    achievements: [
      "Built most of the shop owner portal: customers, a four-step proposal wizard that emails proposals through a Supabase edge function, project and milestone tracking, and a live dashboard that flags at-risk projects.",
      "Built shared React UI components (data tables, metric cards, page headers, empty states) for the monorepo's component library, documented in Storybook.",
      "Closed an MFA bypass and a password-reset account enumeration leak in the auth flow.",
      "Added Playwright end-to-end tests for the auth flows and wrote a Postgres row-level security policy giving staff read-only access to customer data.",
    ],
    skills: ["Typescript", "React", "Supabase", "PostgreSQL", "Material UI", "Vite", "Playwright", "Storybook"],
    logo: "/projects/craftportal/logo.png",
  },
  {
    id: "ground-control-system",
    position: "Software Engineer, UAV Ground Control System",
    company: "Cal Poly Pomona Autonomous Vehicle Lab",
    location: "Pomona, CA",
    startDate: new Date("2025-02-01T12:00:00"),
    endDate: new Date("2026-05-01T12:00:00"),
    description: [
      "Helped build a cross-platform UAV ground control system in object-oriented C++ with Qt/QML and Python on a team of 10, in collaboration with Lockheed Martin.",
      "Delivered iteratively in an Agile workflow and presented progress to Lockheed Martin engineers each semester.",
    ],
    achievements: [
      "Implemented multi-drone waypoint mission management and command-and-control (C2) logic, tested against ArduPilot SITL simulation and then used to command a physical drone (arm, takeoff, waypoint) at a live flight test.",
      "Fixed a concurrency bug where simultaneous missions overwrote a single shared guided-state slot by moving to per-drone mission tracking.",
      "Built the live drone tracking panel and NASA World Wind map display that surfaced real-time MAVLink telemetry received over UDP (battery, position, connection status) to the operator.",
      "Redesigned the command menu bar into reusable, object-oriented QML components, cutting it from 526 to 177 lines.",
    ],
    skills: ["C++", "Qt", "QML", "Python", "MAVLink", "Git"],
    logo: "/projects/ground-control/logo.png",
  },
  {
    id: "resonant-health-ai",
    position: "Software Engineer Intern",
    company: "Resonant Health AI",
    location: "Los Angeles, CA",
    startDate: new Date("2025-03-01T12:00:00"),
    endDate: new Date("2025-05-01T12:00:00"),
    description: [
      "Built an AI-powered clinical chatbot in Next.js and TypeScript on Azure OpenAI (GPT-4o) that generated structured SOAP and H&P notes for clinicians.",
      "Worked in a HIPAA-regulated clinical environment.",
    ],
    achievements: [
      "Owned the post-generation integration, parsing model output and writing it into DrChrono's EHR through RESTful GET and POST endpoints over OAuth 2.0.",
      "Deployed the Next.js app and supporting API services to Azure, enabling real-time clinician access to patient data.",
      "The tool was adopted by clinicians to speed up documentation and give them more time with patients.",
    ],
    skills: ["Next.js", "React", "Typescript", "Azure", "OpenAI"],
    companyUrl: "https://resonanthealth.ai",
    logo: "/projects/resonant-health/logo.png",
  },
  {
    id: "collision-injury-dynamics",
    position: "Software Engineer Intern",
    company: "Collision and Injury Dynamics, Inc.",
    location: "Torrance, CA",
    startDate: new Date("2023-06-01T12:00:00"),
    endDate: new Date("2023-08-01T12:00:00"),
    description: [
      "Built an internal MERN case-management tool for engineering staff that replaced a manual Excel-based workflow.",
    ],
    achievements: [
      "Improved data handling efficiency by 50% compared to the spreadsheet workflow.",
      "Developed the React case-creation flow, with form validation and automatic VIN lookup via the NHTSA API to auto-populate vehicle details, persisting new cases to MongoDB.",
      "Implemented a filtering and query system that let staff search cases by combined criteria such as damage location, make, model, and year.",
    ],
    skills: ["React", "Node.js", "express.js", "MongoDB", "Javascript"],
    companyUrl: "https://collisionandinjury.com",
    logo: "/projects/collision-injury/logo.png",
  },
];
