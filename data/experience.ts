export interface ExperienceEntry {
  id: string;
  organization: string;
  location: string;
  role: string;
  employmentType: string;
  period: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationEntry {
  id: string;
  program: string;
  institution: string;
  period: string;
  details: string;
  certificateUrl?: string;
}

export const experiences: ExperienceEntry[] = [
  {
    id: "ducbot-innovations",
    organization: "DUCBOT INNOVATIONS",
    location: "Thiruvananthapuram, Keralam, India",
    role: "Junior Software Engineer",
    employmentType: "Full-Time",
    period: "Apr 6, 2026 – Dec 2, 2026",
    summary:
      "Collaborated with the engineering team to build, integrate, and maintain a full-stack billing software application across frontend workflows, backend APIs, database operations, and multilingual support.",
    responsibilities: [
      "Collaborated with the development team to build and maintain a full-stack billing software application.",
      "Developed frontend features, backend APIs, database operations, and multilingual support for core billing modules.",
      "Contributed to feature integration, application functionality, and ongoing improvements across the software.",
    ],
    technologies: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "REST APIs",
      "Databases",
      "Multilingual Support",
    ],
  },
];

export const educationEntries: EducationEntry[] = [
  {
    id: "brototype",
    program: "Full Stack Web Development",
    institution: "Brototype Bootcamp",
    period: "May 2025 – Dec 2026",
    certificateUrl:
      "https://drive.google.com/file/d/1HBx6vXltHoO3vidV817Q2EShBXXJ0VaO/view?usp=sharing",
    details:
      "Intensive project-based full-stack web development training centered on building production-grade MERN and TypeScript applications, Clean Architecture, regular technical reviews, and collaborative team projects.",
  },
  {
    id: "higher-secondary",
    program: "Higher Secondary (Humanities)",
    institution: "Kerala State Board",
    period: "Jun 2023 – Mar 2025",
    details:
      "Completed higher secondary education under the Kerala State Board.",
  },
];

export const aboutContent = {
  headline: "Full Stack Developer specializing in MERN, Clean Architecture & Cloud Delivery.",
  summary:
    "Full Stack Developer specializing in JavaScript, TypeScript, React, Node.js, Express, and MongoDB. Experienced in building end-to-end web applications, designing RESTful APIs, implementing authentication and RBAC, integrating third-party services and real-time communication, and deploying containerized applications using Docker and AWS. Hands-on experience with Clean Architecture, Redis caching, CI/CD pipelines, and AI-powered application development.",
  paragraphs: [
    "I specialize in JavaScript, TypeScript, React, Next.js, Node.js, Express, and MongoDB—building end-to-end web applications with Clean Architecture, RESTful APIs, JWT/OAuth/session authentication, and strict role-based access control.",
    "Across production billing software engineering at DUCBOT INNOVATIONS, intensive project-based engineering at Brototype Bootcamp, and systems like WashQueue and Venicara, I own features from database indexing and Redis/Valkey queue orchestration to Dockerized AWS EC2/ECR deployments via GitHub Actions and AWS Systems Manager.",
    "My focus centers on engineering clarity: modeling state transitions explicitly, keeping business rules decoupled from transport layers, preventing concurrency race conditions, and integrating AI capabilities like LangChain + Qdrant RAG and Tesseract + Gemini OCR where they solve real user problems.",
  ],
  principles: [
    {
      index: "01",
      title: "Clean Architecture & SOLID Boundaries",
      detail:
        "Structuring multi-role pnpm monorepos and MVC applications with explicit domain, use-case, and repository isolation.",
    },
    {
      index: "02",
      title: "Security & Access Integrity",
      detail:
        "Implementing JWT, Argon2 hashing, Google OAuth, Passport.js sessions, Zod validation, rate limiting, and RBAC.",
    },
    {
      index: "03",
      title: "Real-Time & Concurrency Control",
      detail:
        "Using Redis/Valkey state locks, node-cron lifecycle jobs, Socket.io broadcasts, and WebRTC peer signaling.",
    },
    {
      index: "04",
      title: "Automated Cloud Delivery",
      detail:
        "Shipping containerized workloads with Docker, GitHub Actions CI/CD, AWS EC2/ECR, AWS SSM, Nginx, and Let's Encrypt.",
    },
  ],
};
