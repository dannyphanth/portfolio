import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  videoArr?: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "forge",
    companyName: "Forge",
    type: "Personal",
    category: ["Full Stack", "AI/ML", "Web Dev"],
    shortDescription:
      "A mentorship platform in Next.js and TypeScript with an Ask AI feature built as pgvector RAG over mentors' own guides, streamed through Claude.",
    techStack: ["Next.js", "Typescript", "React", "PostgreSQL", "Supabase", "pgvector", "OpenAI", "Claude", "Zod", "Vitest"],
    startDate: new Date("2026-01-01T12:00:00"),
    endDate: new Date("2026-12-31T12:00:00"),
    companyLogoImg: "/projects/forge/logo.png",
    pagesInfoArr: [
      {
        title: "Ask AI Chat",
        description:
          "Mentees ask questions and get streamed answers grounded in their mentor's published guides, with source chips linking back to the guide sections used.",
        imgArr: ["/projects/forge/ask-ai.png"],
        videoArr: ["/projects/forge/ask-ai.mp4"],
      },
      {
        title: "Mentor Guides",
        description:
          "Mentors write and publish guides that are automatically chunked and embedded for search every time they're published or edited.",
        imgArr: ["/projects/forge/guides.png"],
      },
      {
        title: "Mentor Dashboard",
        description:
          "The mentor's view of every mentee at a glance, with check-in status and mood trends, backed by a Postgres schema and API routes I designed.",
        imgArr: ["/projects/forge/dashboard.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Forge is a mentorship platform that pairs mentors with mentees. I built it in Next.js and TypeScript with Clerk auth and Postgres on Supabase, and designed the schema, role-based API routes, and Zod-validated inputs myself.",
        "The main feature I built is Ask AI, a retrieval-augmented chat for mentees. Published mentor guides are split into heading-aware chunks of about 500 tokens, embedded with OpenAI's text-embedding-3-small, and stored in Postgres with pgvector. Search runs as HNSW cosine similarity scoped to the mentee's active mentor through a SECURITY DEFINER SQL function, so a mentee only ever retrieves their own mentor's content.",
        "Answers stream back from Claude Sonnet over server-sent events with the last 10 turns of conversation history, and each answer stores the chunks it used so the UI can show source chips. Guides re-index automatically whenever they're published or edited.",
        "The feature is covered by Vitest tests with Supabase and OpenAI mocked, including chunking, knowledge sync, chat status codes, and SSE event order.",
      ],
      bullets: [
        "Built Ask AI as pgvector RAG: heading-aware chunks, OpenAI embeddings, and HNSW cosine search",
        "Scoped retrieval to the mentee's active mentor through a SECURITY DEFINER SQL function",
        "Streamed answers from Claude Sonnet over SSE with the last 10 turns of history",
        "Re-indexed guides automatically on publish and edit",
        "Designed the Postgres schema, role-based API routes, and Zod-validated inputs",
        "Covered chunking, sync, status codes, and SSE ordering with Vitest",
      ],
    },
  },
  {
    id: "ground-control-system",
    companyName: "UAV Ground Control System",
    type: "Professional",
    category: ["Software Dev", "UI/UX"],
    shortDescription:
      "A cross-platform drone ground control system in C++ and Qt/QML, built with a team of 10 in collaboration with Lockheed Martin, tested in simulation and flown on a real drone.",
    techStack: ["C++", "Qt", "QML", "Python", "MAVLink", "Git"],
    startDate: new Date("2025-02-01T12:00:00"),
    endDate: new Date("2026-05-01T12:00:00"),
    companyLogoImg: "/projects/ground-control/logo.png",
    pagesInfoArr: [
      {
        title: "Ground Control System Interface",
        description:
          "Cross-platform Qt (C++) GUI with an interactive NASA World Wind map, telemetry display, and drone tracking panel. In the clip, the system rejects a takeoff until the drone is armed, then arms it and takes off in ArduPilot SITL simulation.",
        imgArr: [],
        videoArr: ["/projects/ground-control/command-control.mp4"],
      },
      {
        title: "Multi-Drone Mission Planning",
        description:
          "Planning waypoint routes for several drones and sending them out, then watching the drones fly their missions at the same time in ArduPilot SITL simulation (shown at 2x speed).",
        imgArr: [],
        videoArr: ["/projects/ground-control/mission-planning.mp4"],
      },
      {
        title: "Flight Test Day",
        description:
          "Our team's VTOL drone being prepped at the flight field, where we used the ground control system to arm, take off, and fly a waypoint for the first time.",
        imgArr: ["/projects/ground-control/flight-test.jpg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "At Cal Poly Pomona's Autonomous Vehicle Lab, I worked on a team of 10 building a cross-platform ground control system for drones in object-oriented C++ with Qt/QML and Python. The project was a collaboration with Lockheed Martin, and we presented our progress to their engineers each semester.",
        "My main area was multi-drone mission management and command-and-control: turning the waypoints an operator plans on the map into commands each drone executes. I also built the live tracking panel and the map display, built on NASA's World Wind, that shows each drone's real-time MAVLink telemetry (battery, position, and connection status) received over UDP.",
        "The hardest problem I worked on was a concurrency bug: starting a mission on a second drone interrupted the first one, because guided-mission state lived in a single shared slot. I replaced it with per-drone mission tracking and verified the fix by running concurrent missions against ArduPilot's SITL simulator.",
        "At the end of the term we took the system to a flight field and used it to command a real drone for the first time: arm, takeoff, and fly a waypoint planned in the mission planner.",
      ],
      bullets: [
        "Implemented multi-drone waypoint mission management and command-and-control (C2) logic",
        "Fixed a concurrency bug by moving from a shared guided-state slot to per-drone mission tracking",
        "Tested against ArduPilot SITL, then commanded a physical drone at a live flight test",
        "Built the live tracking panel and NASA World Wind map display for real-time MAVLink telemetry over UDP",
        "Refactored the command menu bar into reusable QML components, from 526 to 177 lines",
        "Presented progress to Lockheed Martin engineers each semester",
      ],
    },
  },
  {
    id: "classassist",
    companyName: "ClassAssist",
    type: "Personal",
    category: ["Full Stack", "AI/ML", "Frontend"],
    shortDescription:
      "BroncoHacks 2026 Best AI/ML Award (~50 teams): an AI classroom assistant that uses computer vision to flag student disengagement and generates notes on material students missed.",
    githubLink: "https://github.com/Samuaray/ClassAssist.AI",
    techStack: ["React", "Python", "Computer Vision"],
    startDate: new Date("2026-05-01T12:00:00"),
    endDate: new Date("2026-05-01T12:00:00"),
    companyLogoImg: "/projects/classassist/logo.png",
    pagesInfoArr: [
      {
        title: "Instructor Dashboard",
        description:
          "The teacher dashboard during a live lecture. When the computer vision pipeline flags a student as disengaged, their seat lights up, the engagement map updates, and the event shows up next to the live transcript. Shown with demo students.",
        imgArr: ["/projects/classassist/dashboard.png"],
      },
      {
        title: "Student Catch-Up",
        description:
          "What a student sees after looking away: a private check-in summarizing what they missed, built from the lecture transcript, with quick follow-ups like \"Explain it simpler\" or \"Quiz me on this.\" Shown with demo data.",
        imgArr: ["/projects/classassist/notes.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "ClassAssist is an AI-powered classroom assistant my team built at BroncoHacks 2026, where it won the Best AI/ML Award out of about 50 teams. It analyzes live lecture video with a computer vision model to flag when students are disengaged, and uses transcription to generate notes on the material they missed.",
        "I built the frontend dashboard and integrated the computer vision model's output into it, so an instructor can see engagement signals as the lecture happens.",
        "I also owned testing across the computer vision and transcription pipeline, writing test cases to validate that the generated notes actually covered the material students missed.",
      ],
      bullets: [
        "Won the Best AI/ML Award at BroncoHacks 2026 (~50 teams)",
        "Built the frontend dashboard and integrated the computer vision model's output",
        "Owned testing across the computer vision and transcription pipeline",
        "Wrote test cases validating note generation for missed material",
      ],
    },
  },
  {
    id: "craftportal",
    companyName: "CraftPortal",
    type: "Professional",
    category: ["Full Stack", "Frontend", "Web Dev"],
    shortDescription:
      "A B2B platform for custom millwork shops. I'm building v2 as one of two engineers, including most of the shop owner portal, shared React components, and auth security fixes.",
    techStack: ["Typescript", "React", "Vite", "Material UI", "Supabase", "PostgreSQL", "Playwright", "Storybook", "Turborepo"],
    startDate: new Date("2026-09-01T12:00:00"),
    endDate: new Date("2026-12-31T12:00:00"),
    companyLogoImg: "/projects/craftportal/logo.png",
    pagesInfoArr: [
      {
        title: "Shop Dashboard",
        description:
          "The shop owner's home screen: revenue, active projects, and open proposals at a glance, plus projects that need attention because they're on hold or behind on a milestone. Shown with demo data.",
        imgArr: ["/projects/craftportal/dashboard.png"],
      },
      {
        title: "Proposal Wizard",
        description:
          "A four-step wizard for building a proposal (customer, line items, terms, review) with a live preview of what the customer will see. Sending it emails the proposal to the customer.",
        imgArr: ["/projects/craftportal/proposal-wizard.png"],
        videoArr: ["/projects/craftportal/proposal-wizard.mp4"],
      },
      {
        title: "Project Designs",
        description:
          "Uploading a shop drawing to a project, reviewing it in the built-in PDF viewer, and sharing it with the customer for approval.",
        imgArr: [],
        videoArr: ["/projects/craftportal/project-designs.mp4"],
      },
      {
        title: "Customers",
        description:
          "The shop's customer list, with search, active and archived views, and a table or card layout.",
        imgArr: ["/projects/craftportal/customers.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "CraftPortal is a B2B platform for custom millwork shops. A client's shop already runs on v1, and I'm one of two engineers building v2 in a TypeScript monorepo (React, Vite, Material UI, Turborepo) on Supabase (Postgres, Auth, Storage, Edge Functions). All work ships through code-reviewed pull requests and a GitHub Actions CI pipeline.",
        "I built most of the shop owner portal: sign-in and password reset, customer management, a four-step proposal wizard that emails proposals through a Supabase edge function, project and milestone tracking, settings, and a live dashboard that flags at-risk projects. I also built shared React UI components for the monorepo's component library and documented them in Storybook.",
        "On the security side, I closed an MFA bypass and a password-reset account enumeration leak in the auth flow, added Playwright end-to-end tests for login and password reset, and wrote a Postgres row-level security policy giving staff read-only access to customer data.",
      ],
      bullets: [
        "Built most of the v2 shop owner portal in React and TypeScript",
        "Built a four-step proposal wizard that emails proposals through a Supabase edge function",
        "Built a live dashboard flagging projects with near deadlines or overdue milestones",
        "Built shared React components documented in Storybook",
        "Closed an MFA bypass and a password-reset account enumeration leak",
        "Added Playwright end-to-end tests and a Postgres row-level security policy",
      ],
    },
  },
  {
    id: "resonant-health-ai",
    companyName: "Resonant Health AI",
    type: "Professional",
    category: ["Web Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "Developed a clinical chatbot using Next.js to generate structured SOAP and H&P notes, streamlining clinical documentation for healthcare professionals.",
    websiteLink: "https://resonanthealth.ai",
    techStack: [
      "Next.js",
      "React",
      "Typescript",
      "Azure",
    ],
    startDate: new Date("2025-03-01T12:00:00"),
    endDate: new Date("2025-05-01T12:00:00"),
    companyLogoImg: "/projects/resonant-health/logo.png",
    pagesInfoArr: [
      {
        title: "Clinical Chatbot Interface",
        description:
          "Intuitive chatbot interface for healthcare professionals to generate structured clinical notes",
        imgArr: ["/projects/resonant-health/chatbot_1.png"],
      },
      {
        title: "SOAP Notes Generation",
        description:
          "Automated generation of structured SOAP (Subjective, Objective, Assessment, Plan) notes",
        imgArr: ["/projects/resonant-health/soap_notes.png"],
      },
      {
        title: "EHR Integration",
        description:
          "Seamless integration with DrChrono's API for HIPAA-compliant patient data access",
        imgArr: ["/projects/resonant-health/ehr_integration.png"],
      },
      {
        title: "Azure Production Infrastructure",
        description:
          "Complete cloud infrastructure with App Service, Application Insights, managed identity, private endpoints, and MySQL database for secure healthcare applications",
        imgArr: ["/projects/resonant-health/azure_deployment.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "As a Software Engineer Intern at Resonant Health AI, I contributed to the development of an innovative clinical chatbot designed to streamline healthcare documentation processes. The project focused on creating a Next.js-based application that generates structured SOAP and H&P notes for healthcare professionals.",
        "I conducted extensive research on Electronic Health Record (EHR) standards and successfully integrated DrChrono's API using OAuth 2.0 to ensure HIPAA-compliant authentication and secure data access. This integration included implementing GET and POST endpoints for retrieving and updating client information, enabling seamless data flow between the clinical chatbot and the EHR system.",
        "The application features a modern, responsive UI built with React and TypeScript, providing healthcare professionals with an intuitive interface for generating clinical documentation. The backend services were developed and deployed on Azure, enabling real-time interaction with patient data while maintaining security and scalability through the DrChrono API integration.",
        "Key achievements include implementing secure authentication flows, developing scalable UI features, and ensuring compliance with healthcare data protection standards. The DrChrono API integration for client information management significantly improved clinical documentation efficiency and reduced the time healthcare professionals spend on administrative tasks.",
      ],
      bullets: [
        "Developed a clinical chatbot using Next.js to generate structured SOAP and H&P notes",
        "Researched and integrated DrChrono's API using OAuth 2.0 for HIPAA-compliant authentication",
        "Implemented GET and POST endpoints for DrChrono API to retrieve and update client information",
        "Built scalable UI features and backend services deployed on Azure",
        "Enabled real-time interaction with patient data through DrChrono API integration",
        "Streamlined clinical documentation processes for healthcare professionals",
        "Implemented secure authentication flows and data protection measures",
        "Reduced administrative burden on healthcare professionals through automation",
      ],
    },
  },
  {
    id: "collision-injury-dynamics",
    companyName: "Collision and Injury Dynamics, Inc.",
    type: "Professional",
    category: ["Web Dev", "Full Stack", "Backend"],
    shortDescription:
      "Developed a crash case management system for motor accident consulting with VIN lookup integration, enabling case creation, search, and filtering with 50% improved data handling efficiency.",
    websiteLink: "https://collisionandinjury.com",
    techStack: [
      "React",
      "Node.js",
      "express.js",
      "MongoDB",
      "Javascript",
      "RESTful API",
    ],
    startDate: new Date("2023-06-01T12:00:00"),
    endDate: new Date("2023-08-01T12:00:00"),
    companyLogoImg: "/projects/collision-injury/logo.png",
    pagesInfoArr: [
      {
        title: "Case Creation Interface",
        description:
          "Intuitive form for creating new crash cases with comprehensive data collection, validation, and automatic VIN lookup integration using NHTSA API",
        imgArr: [],
        videoArr: [
          "/projects/collision-injury/case-creation-interface.mp4"
        ],
      },
      {
        title: "Case Search & Filtering",
        description:
          "Advanced search functionality with multiple filter options for efficient case retrieval and management",
        imgArr: [
          "/projects/collision-injury/case-search.png"
        ],
        videoArr: [
          "/projects/collision-injury/case-filter.mp4"
        ],
      },
      {
        title: "Case Management Dashboard",
        description:
          "Centralized dashboard for viewing and managing all crash cases with real-time updates",
        imgArr: [],
        videoArr: [
          "/projects/collision-injury/case-dashboard.mp4"
        ],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "During my internship at Collision and Injury Dynamics, Inc., I developed a comprehensive crash case management system for a motor accident consulting firm. The application was built using the MERN stack and designed to streamline the company's case management processes, enabling efficient creation, search, and filtering of crash cases.",
        "I built a dynamic, interactive frontend using React that provided consultants with an intuitive interface for creating new crash cases, searching through existing cases, and applying various filters to quickly locate specific information. A standout feature was the integration with the NHTSA (National Highway Traffic Safety Administration) API, which automatically retrieves comprehensive vehicle information using VIN numbers through the findbyvin GET endpoint.",
        "The backend was structured using Express.js and Node.js, with MongoDB serving as the database for optimal scalability and performance. The VIN lookup integration significantly improved data accuracy by automatically populating vehicle details, reducing manual data entry and potential errors in case documentation.",
        "The application achieved a 50% increase in data handling efficiency, demonstrating the significant impact of well-designed case management systems. The project showcased my ability to work with modern web technologies and create solutions that directly improve business operations in the consulting industry.",
      ],
      bullets: [
        "Developed a crash case management system using MERN stack for motor accident consulting",
        "Integrated NHTSA API's findbyvin endpoint for automatic vehicle information retrieval",
        "Increased data handling efficiency by 50% through streamlined case management processes",
        "Built intuitive case creation interface with comprehensive data collection and validation",
        "Implemented advanced search and filtering functionality for efficient case retrieval",
        "Created centralized dashboard for viewing and managing all crash cases",
        "Structured backend using Express.js, Node.js, and MongoDB for scalability",
        "Designed user-friendly interface that improved consultant productivity and case management",
      ],
    },
  },
  {
    id: "dsai-club",
    companyName: "Data Science & AI Club",
    type: "Personal",
    category: ["Web Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "Managed and maintained the club's official website, ensuring consistent uptime, performance, and mobile responsiveness with modern frameworks.",
    techStack: [
      "React",
      "Next.js",
      "Javascript",
      "HTML 5",
      "CSS 3",
    ],
    startDate: new Date("2025-03-01T12:00:00"),
    endDate: new Date("2026-05-01T12:00:00"),
    companyLogoImg: "/projects/dsai-club/logo.png",
    pagesInfoArr: [
      {
        title: "Club Homepage",
        description:
          "Modern and responsive homepage showcasing club events, workshops, and member resources",
        imgArr: [],
        videoArr: ["/projects/dsai-club/homepage.mp4"],
      },
      {
        title: "Events & Workshops",
        description:
          "Dynamic events page with workshop listings, speaker information, and registration functionality",
        imgArr: [],
        videoArr: ["/projects/dsai-club/events.mp4"],
      },
      {
        title: "Resources",
        description:
          "Content management system for publishing updates on workshops, speaker events, and hackathons",
        imgArr: [],
        videoArr: ["/projects/dsai-club/resources.mp4"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "As Webmaster and Full Stack Developer for the Data Science & AI Club, I took on the responsibility of managing and maintaining the club's official website. This role involved ensuring consistent uptime, optimal performance, and mobile responsiveness to support the club's growing membership and diverse activities.",
        "I designed and implemented new features using modern frameworks including React and Next.js to support events, resources, and member content. The website serves as a central hub for club activities, providing members with easy access to workshop information, speaker events, and hackathon announcements.",
        "Collaborating closely with executive members, I published regular updates on workshops, speaker events, and hackathons, driving engagement through an optimized user experience. The platform features a responsive design that works seamlessly across desktop and mobile devices, ensuring accessibility for all members.",
        "Key features include an events management system and resources portal that provides members with easy access to club information and updates.",
      ],
      bullets: [
        "Managed and maintained the club's official website with consistent uptime and performance",
        "Designed and implemented new features using React and Next.js for modern functionality",
        "Ensured mobile responsiveness and optimal user experience across all devices",
        "Collaborated with executive members to publish updates on workshops and events",
        "Implemented content management system for resources and event announcements",
        "Created comprehensive resources section with easy access to club information and updates",
        "Optimized website performance and user engagement through modern web technologies",
        "Supported club growth and member engagement through improved digital presence",
      ],
    },
  },
  {
    id: "oracle-andackathon",
    companyName: "Your Next Local Hospital",
    type: "Personal",
    category: ["Data"],
    shortDescription:
      "1st place, Datathon Track at the Oracle AnDackaThon (10 teams): SQL analysis of San Francisco EMS dispatch data on Oracle Cloud to find gaps in healthcare access.",
    techStack: ["SQL", "Oracle Cloud"],
    startDate: new Date("2026-04-01T12:00:00"),
    endDate: new Date("2026-04-01T12:00:00"),
    companyLogoImg: "/projects/oracle-andackathon/logo.png",
    pagesInfoArr: [
      {
        title: "1st Place, Datathon Track",
        description:
          "Our team (Team 5, Fly High Angela) after winning the Datathon Track out of 10 teams.",
        imgArr: ["/projects/oracle-andackathon/first-place.jpg"],
      },
      {
        title: "Scoring Every Neighborhood",
        description:
          "We combined five years of EMS dispatch calls, response times, crime incidents, hospital locations, and hospital diversions into one weighted SQL score for each of San Francisco's 30 neighborhoods.",
        imgArr: [
          "/projects/oracle-andackathon/slide-sql-process.png",
          "/projects/oracle-andackathon/slide-scores.png",
        ],
      },
      {
        title: "Mapping the Gaps",
        description:
          "Mapping high-priority EMS calls against current hospital locations showed where people wait longest for care. The most underserved neighborhoods were Visitacion Valley, Outer Sunset, Treasure Island, Excelsior, and Bayview.",
        imgArr: [
          "/projects/oracle-andackathon/slide-emergencies-vs-hospitals.png",
          "/projects/oracle-andackathon/slide-best-places.png",
        ],
      },
      {
        title: "Final Presentation",
        description:
          "Presenting our deck to the judging panel, including what a new hospital would need beyond the building itself: zoning, roads, transit, power, water, and parking.",
        imgArr: [
          "/projects/oracle-andackathon/presenting.jpg",
          "/projects/oracle-andackathon/slide-conclusion.png",
        ],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "\"Your Next Local Hospital\" won 1st place in the Datathon Track at the Oracle AnDackaThon, out of 10 teams. We built it on Oracle Cloud Infrastructure, writing SQL queries with Oracle Spatial to analyze large-scale San Francisco EMS dispatch data and identify gaps in healthcare access.",
        "We presented the analysis to a judging panel of Oracle engineers.",
      ],
      bullets: [
        "Won 1st place in the Datathon Track (10 teams)",
        "Wrote SQL with Oracle Spatial over large-scale San Francisco EMS dispatch data",
        "Identified gaps in healthcare access",
        "Presented the analysis to Oracle engineers",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
