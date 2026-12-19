function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/+$/, "")}`;

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) return `https://${vercelPreview.replace(/\/+$/, "")}`;

  return "https://rashidnarikkodan.online";
}

export const siteConfig = {
  name: "Rashid Narikkodan",
  role: "Full Stack Developer (MERN)",
  tagline: "I build systems, not just interfaces.",
  description:
    "Full Stack Developer specializing in JavaScript, TypeScript, React, Node.js, Express, and MongoDB. Experienced with Clean Architecture, Redis/Valkey, real-time communication, Docker, AWS, CI/CD, and AI-powered RAG applications.",
  url: resolveSiteUrl(),
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "rashidnarikkodan20@gmail.com",
  phone: "+91 97452 39794",
  whatsapp: "https://wa.me/919745239794",
  location: "Malappuram, Kerala, India",
  github:
    process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/rashidnarikkodan",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://linkedin.com/in/rashidnarikkodan",
  leetcode:
    process.env.NEXT_PUBLIC_LEETCODE_URL ||
    "https://leetcode.com/u/rashidnarikkodan",
  x: process.env.NEXT_PUBLIC_X_URL || "https://x.com/rashidnarikodan",
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://instagram.com/rashid_narikkodan",
  portraitUrl: process.env.NEXT_PUBLIC_PORTRAIT_URL || "",
  resumePath: "/Rashid_Narikkodan_Resume_2026-12-09.pdf",
  availability: {
    status: "Open to full-stack engineering roles",
    location: "Malappuram, Kerala, India",
  },
  technicalSkills: [
    {
      key: "languages",
      category: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"],
      context:
        "Strict TypeScript and modern ES6+ across React 19 frontends, Express 5 / Node.js backends, and SQL/document schemas.",
    },
    {
      key: "frontend",
      category: "Frontend",
      items: [
        "React",
        "Next.js",
        "Zustand",
        "React Router",
        "Tailwind CSS",
        "Vite",
        "EJS",
      ],
      context:
        "Component architectures spanning React 19 + Vite SPAs, Next.js 16 App Router, Zustand state, and server-rendered EJS views.",
    },
    {
      key: "backend",
      category: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "RESTful API Design",
        "JWT Authentication",
        "OAuth 2.0",
        "Session-Based Authentication",
        "Role-Based Access Control (RBAC)",
        "Custom Middleware",
        "Input Validation",
        "Centralized Error Handling",
        "Rate Limiting",
        "API Pagination",
        "File Upload Management",
        "WebSockets",
        "Socket.io",
        "WebRTC",
      ],
      context:
        "Production REST APIs, multi-role RBAC, JWT/Argon2/Google OAuth/Passport.js auth, Socket.io telemetry, and WebRTC peer-to-peer audio.",
    },
    {
      key: "database",
      category: "Databases & Storage",
      items: [
        "MongoDB",
        "Mongoose",
        "PostgreSQL",
        "Redis",
        "Firebase",
        "Cloudinary",
        "AWS S3",
        "Qdrant (Vector Database)",
      ],
      context:
        "Durable MongoDB/PostgreSQL schemas paired with Redis/Valkey queue locks, Qdrant vector search, S3, Firestore, and Cloudinary.",
    },
    {
      key: "architecture",
      category: "Architecture",
      items: [
        "Clean Architecture",
        "Model-View-Controller (MVC)",
        "SOLID Principles",
        "Object-Oriented Programming (OOP)",
        "Caching Strategies",
        "Scheduled Jobs (node-cron)",
        "System Design Fundamentals",
      ],
      context:
        "Clean Architecture monorepos across multi-role apps, MVC storefront pipelines, SOLID boundaries, and scheduled no-show jobs.",
    },
    {
      key: "infrastructure",
      category: "DevOps & Tools",
      items: [
        "Linux",
        "Docker",
        "Docker Compose",
        "GitHub Actions (CI/CD)",
        "AWS EC2",
        "AWS ECR",
        "AWS Systems Manager (SSM)",
        "Nginx",
        "Let's Encrypt",
        "Git",
        "GitHub",
        "Vercel",
        "Postman",
        "Vitest",
        "ESLint",
        "Figma",
        "Jira",
      ],
      context:
        "Automated Docker deployments to AWS EC2/ECR via GitHub Actions & SSM, Nginx HTTPS with Let's Encrypt, Vitest, and Vercel.",
    },
    {
      key: "working",
      category: "Working Knowledge",
      items: [
        "GraphQL",
        "Redux Toolkit",
        "Supabase",
        "Three.js",
        "Retrieval-Augmented Generation (RAG)",
        "Vector Embeddings & Semantic Search",
        "LangChain",
        "LLM Integration (Ollama, Gemini API)",
        "Optical Character Recognition (OCR) with Tesseract",
        "Event-Driven Architecture",
      ],
      context:
        "LangChain + Qdrant RAG pipelines, Gemini API & Ollama integrations, Tesseract OCR extraction (AadhaarLens), and event-driven flows.",
    },
  ],
  navigation: [
    { label: "Projects", href: "/#projects", shortcut: "P" },
    { label: "Journey", href: "/#experience", shortcut: "E" },
    { label: "Architecture", href: "/#architecture", shortcut: "A" },
    { label: "Skills", href: "/#expertise", shortcut: "S" },
    { label: "About", href: "/#about", shortcut: "I" },
    { label: "Contact", href: "/#contact", shortcut: "C" },
  ],
} as const;
