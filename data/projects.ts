export type ProjectTier = "main" | "mini";

export type ProjectPreviewKind =
  | "queue-board"
  | "ecommerce-crm"
  | "bakery-rbac"
  | "auto";

export interface ArchitectureFlowLayer {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  components: string[];
  flowSteps: {
    step: string;
    actor: string;
    action: string;
    guarantee: string;
  }[];
  dataModelSnippet: {
    title: string;
    language: string;
    code: string;
  };
  tradeOff: string;
}

export interface EngineeringChallenge {
  title: string;
  problem: string;
  solution: string;
  tradeOff: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  tier: ProjectTier;
  name: string;
  subtitle: string;
  category: string;
  featured: boolean;
  status: string;
  summary: string;
  technologies: string[];
  filterTags: string[];
  highlights: string[];
  links: {
    live?: string;
    api?: string;
    github?: string;
  };
  previewKind?: ProjectPreviewKind;
  iframeDefault?: boolean;
  overview: string;
  problemSolved: string;
  personalContribution: string[];
  technologyDecisions: {
    choice: string;
    rationale: string;
  }[];
  architectureSummary: string;
  architectureLayers: {
    layer: string;
    responsibility: string;
    stack: string;
  }[];
  challenges: EngineeringChallenge[];
  previewModules?: {
    title: string;
    caption: string;
    kind: ProjectPreviewKind;
  }[];
}

export interface MiniProject {
  slug: string;
  name: string;
  category: string;
  summary: string;
  technologies: string[];
  links: {
    live?: string;
    github?: string;
  };
}

/**
 * MAIN PROJECTS (Mirrors Resume "MAIN PROJECTS")
 */
export const mainProjects: ProjectCaseStudy[] = [
  {
    slug: "washqueue",
    index: "01",
    tier: "main",
    name: "WashQueue",
    subtitle: "Car Wash Booking and Queue Management Platform",
    category: "Main Project · Clean Architecture · Real-Time · AI RAG",
    featured: true,
    status: "Live Production System",
    summary:
      "Multi-role vehicle wash booking and real-time queue platform built as a pnpm monorepo with React 19, TypeScript, and Express 5 following Clean Architecture across customer, manager, owner, and admin applications—featuring Socket.io queue tracking, Redis/Valkey state, QR check-in, Razorpay, Qdrant + LangChain RAG, and automated Docker deployments to AWS EC2/ECR.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Redis / Valkey",
      "Socket.io",
      "Razorpay",
      "JWT / Argon2 / Google OAuth",
      "Qdrant",
      "LangChain / RAG",
      "node-cron",
      "Docker",
      "AWS EC2 / ECR / SSM",
      "GitHub Actions",
    ],
    filterTags: ["TypeScript", "React", "Node.js", "MongoDB", "Redis", "Socket.IO"],
    highlights: [
      "pnpm monorepo following Clean Architecture across customer, manager, owner & admin apps",
      "Real-time queue tracking with Socket.io & Redis/Valkey-backed state management",
      "Scheduled booking, no-show processing (node-cron), QR-based check-in & lifecycle state machine",
      "JWT, Argon2, and Google OAuth authentication with role-based authorization",
      "Razorpay payment processing, Qdrant + LangChain RAG, and AWS EC2/ECR CI/CD",
    ],
    links: {
      live: "https://washqueue.rashidnarikkodan.online",
      api: "https://washqueue-api.rashidnarikkodan.online",
      github: "https://github.com/rashidnarikkodan/WashQueue",
    },
    previewKind: "queue-board",
    iframeDefault: true,
    overview:
      "WashQueue is a multi-role vehicle wash booking and queue management platform architected in a pnpm monorepo using React 19, TypeScript, and Express 5. Built around Clean Architecture principles, it coordinates four distinct operational surfaces—customer, manager, owner, and admin—backed by MongoDB, Redis/Valkey, Socket.io, Razorpay, Qdrant + LangChain RAG, and automated AWS CI/CD.",
    problemSolved:
      "Vehicle wash centers face double-booked time slots, uncoordinated walk-in vs scheduled queues, manual check-in friction, and no-show bottlenecks. WashQueue enforces a deterministic booking lifecycle state machine with Redis/Valkey state coordination, QR-based check-in, scheduled no-show handling, live Socket.io updates, and grounded RAG customer assistance.",
    personalContribution: [
      "Architected and developed a multi-role vehicle wash booking platform using a pnpm monorepo, React 19, TypeScript, and Express 5, following Clean Architecture principles across customer, manager, owner, and admin applications.",
      "Implemented real-time queue tracking with Socket.io, Redis/Valkey-backed state management, scheduled booking and no-show processing, QR-based check-in, and a booking lifecycle state machine; integrated Razorpay for payment processing.",
      "Implemented secure authentication using JWT, Argon2, and Google OAuth, with role-based authorization across all four application roles.",
      "Integrated Qdrant vector database and LangChain for RAG-based retrieval over platform knowledge.",
      "Automated Docker container builds and deployments to AWS EC2/ECR using GitHub Actions and AWS Systems Manager (SSM).",
    ],
    technologyDecisions: [
      {
        choice: "pnpm Monorepo + Clean Architecture",
        rationale:
          "Keeps domain entities, use cases, and shared TypeScript contracts cleanly decoupled from Express 5 transport and React 19 clients across customer, manager, owner, and admin apps.",
      },
      {
        choice: "Redis / Valkey alongside MongoDB",
        rationale:
          "MongoDB persists durable bookings, users, and payments while Redis/Valkey manages high-frequency queue state and atomic reservation locks.",
      },
      {
        choice: "JWT + Argon2 + Google OAuth",
        rationale:
          "Combines memory-hard Argon2 password hashing, stateless JWT access tokens, and Google OAuth 2.0 with strict role-based authorization.",
      },
      {
        choice: "Qdrant + LangChain RAG",
        rationale:
          "Pairs semantic vector retrieval in Qdrant with LangChain orchestration so chatbot answers stay grounded in WashQueue domain context.",
      },
      {
        choice: "Docker + AWS EC2/ECR + GitHub Actions + SSM",
        rationale:
          "Automates reproducible image builds to ECR and zero-SSH remote rollouts to EC2 through AWS Systems Manager.",
      },
    ],
    architectureSummary:
      "A Clean Architecture Express 5 API cluster inside a pnpm monorepo serves React 19 + Vite clients across four roles, coordinating MongoDB persistence, Redis/Valkey queue locks, node-cron scheduled jobs, Socket.io real-time rooms, Razorpay payments, and Qdrant/LangChain RAG—deployed via Docker, GitHub Actions, AWS ECR, EC2, and SSM.",
    architectureLayers: [
      {
        layer: "Multi-Role Frontend Apps",
        responsibility:
          "Customer booking & QR check-in, manager queue dispatch, owner operations, and admin governance.",
        stack: "React 19 · TypeScript · Vite · Socket.io Client",
      },
      {
        layer: "Express 5 & Clean Architecture Core",
        responsibility:
          "Controllers, use cases, domain state machine, Zod validation, JWT/Argon2/OAuth auth, and RBAC guards.",
        stack: "Node.js · Express 5 · TypeScript · Clean Architecture",
      },
      {
        layer: "Queue, Jobs & AI Retrieval",
        responsibility:
          "Redis/Valkey queue state, Socket.io broadcasts, node-cron no-show processing, Razorpay settlement, and Qdrant + LangChain RAG.",
        stack: "Redis/Valkey · Socket.io · node-cron · Qdrant · LangChain",
      },
      {
        layer: "Persistence & AWS Delivery",
        responsibility:
          "MongoDB durable ledger and automated Docker image builds pushed to AWS ECR and rolled out to EC2 via SSM.",
        stack: "MongoDB · Docker · GitHub Actions · AWS EC2/ECR/SSM",
      },
    ],
    challenges: [
      {
        title: "Preventing Double-Bookings & Handling No-Shows",
        problem:
          "Concurrent slot reservations risk race conditions, while unfulfilled bookings can stall bay utilization indefinitely.",
        solution:
          "Combined Redis/Valkey state coordination with an explicit booking lifecycle state machine, QR-based check-in verification, and scheduled node-cron no-show processing.",
        tradeOff:
          "Requires keeping Redis/Valkey queue state and MongoDB lifecycle statuses synchronized on every state transition.",
      },
      {
        title: "Securing Multi-Role Access Across 4 Operational Personas",
        problem:
          "Customer, manager, owner, and admin workflows share underlying booking and bay entities with very different permission scopes.",
        solution:
          "Enforced Clean Architecture boundary checks with JWT, Argon2 credential hashing, Google OAuth, and role-based authorization middleware.",
        tradeOff:
          "More explicit policy guards per use case, preventing privilege escalation across portals.",
      },
      {
        title: "Automating Production Rollouts Without Direct SSH Exposure",
        problem:
          "Manual server deployments create configuration drift and require exposing SSH ports in production.",
        solution:
          "Built GitHub Actions pipelines that push Docker containers to AWS ECR and trigger remote updates on EC2 via AWS Systems Manager (SSM).",
        tradeOff:
          "Requires initial IAM and ECR/SSM pipeline setup, yielding repeatable, auditable deployments.",
      },
    ],
    previewModules: [
      {
        title: "Live Application & Queue State Preview",
        caption:
          "Live WashQueue deployment preview and interactive Redis/Valkey + Socket.io queue state simulation.",
        kind: "queue-board",
      },
    ],
  },
  {
    slug: "venicara",
    index: "02",
    tier: "main",
    name: "Venicara",
    subtitle: "Luxury Fragrance E-Commerce Platform",
    category: "Main Project · MVC Architecture · Analytics & Nginx HTTPS",
    featured: false,
    status: "Production MVC System",
    summary:
      "Full-stack luxury fragrance e-commerce platform built with Node.js, Express.js, MongoDB, EJS, Tailwind CSS, and Passport.js—featuring Razorpay wallet top-ups, order tracking, returns, coupon management, Chart.js admin analytics, PDF/Excel reports, and Nginx HTTPS deployment.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "EJS",
      "Tailwind CSS",
      "Passport.js",
      "Razorpay",
      "Chart.js",
      "Nginx",
      "MVC",
    ],
    filterTags: ["Node.js", "MongoDB", "EJS", "JavaScript"],
    highlights: [
      "MVC architecture with product catalog, cart, wishlist & order management",
      "Passport.js session-based authentication with role-based access control",
      "Razorpay payment & wallet top-ups, coupon management, returns & order tracking",
      "Interactive admin analytics with Chart.js and PDF/Excel report generation",
      "Nginx-based HTTPS production deployment",
    ],
    links: {
      live: "https://venicara.onrender.com",
      github: "https://github.com/rashidnarikkodan/Venicara_v2",
    },
    previewKind: "ecommerce-crm",
    iframeDefault: true,
    overview:
      "Venicara is a full-stack luxury fragrance e-commerce platform designed around the Model-View-Controller (MVC) architecture with Node.js, Express.js, MongoDB, EJS, and Tailwind CSS. It covers customer shopping workflows alongside comprehensive back-office analytics, reporting, and order lifecycle tooling.",
    problemSolved:
      "Luxury e-commerce requires reliable session security, flexible promotional and wallet mechanics (coupons, Razorpay wallet top-ups, returns), and real-time operational visibility through charts and exportable financial reports.",
    personalContribution: [
      "Designed and developed a full-stack e-commerce platform using MVC architecture, implementing product catalog management, shopping cart, wishlist, order management, and Passport.js session-based authentication with role-based access control.",
      "Integrated Razorpay wallet top-ups and implemented order tracking, returns, and coupon management.",
      "Built interactive admin analytics powered by Chart.js along with downloadable PDF and Excel report generation.",
      "Configured Nginx reverse-proxy HTTPS deployment for production serving.",
    ],
    technologyDecisions: [
      {
        choice: "Express MVC + EJS + Tailwind CSS",
        rationale:
          "Produces fast server-rendered catalog pages with clean session state and unified customer/admin routing.",
      },
      {
        choice: "Passport.js Session Auth + RBAC",
        rationale:
          "Provides battle-tested session authentication with strict separation between shopper accounts and admin management routes.",
      },
      {
        choice: "Chart.js + PDF/Excel Export + Nginx HTTPS",
        rationale:
          "Turns MongoDB order aggregations into visual dashboards and portable accounting exports served over TLS via Nginx.",
      },
    ],
    architectureSummary:
      "A cohesive Node.js and Express.js MVC application backed by MongoDB, secured by Passport.js sessions and RBAC, integrated with Razorpay for payments and wallet top-ups, and fronted by Nginx over HTTPS.",
    architectureLayers: [
      {
        layer: "Storefront & Admin Views",
        responsibility:
          "Server-rendered catalog, cart, wishlist, wallet, order tracking, and Chart.js admin dashboards.",
        stack: "EJS · Tailwind CSS · Chart.js",
      },
      {
        layer: "MVC Controllers & Auth",
        responsibility:
          "Passport.js session authentication, RBAC guards, coupon validation, return workflows, and PDF/Excel generation.",
        stack: "Node.js · Express.js · Passport.js · Razorpay",
      },
      {
        layer: "Database & Reverse Proxy",
        responsibility:
          "MongoDB schemas and aggregations behind Nginx HTTPS termination.",
        stack: "MongoDB · Nginx · Let's Encrypt",
      },
    ],
    challenges: [
      {
        title: "Consistent Pricing Across Coupons, Wallet Top-Ups & Returns",
        problem:
          "Combining coupon discounts, wallet balances, and partial/full returns can cause accounting drift if calculated client-side.",
        solution:
          "Centralized all cart totals, coupon eligibility, wallet ledger adjustments, and return refunds inside server-side MVC order services with immutable order snapshots.",
        tradeOff:
          "Requires server round-trips on cart and coupon updates to guarantee exact ledger accuracy.",
      },
      {
        title: "Delivering Interactive Analytics & Exportable Reports",
        problem:
          "Administrators need both quick visual trends and offline PDF/Excel spreadsheets from the same underlying order data.",
        solution:
          "Built MongoDB aggregation queries feeding both Chart.js visualizations and server-generated PDF/Excel export streams.",
        tradeOff:
          "Report exports execute synchronously on request, scoped cleanly by date range filters.",
      },
    ],
    previewModules: [
      {
        title: "MVC Storefront, Wallet & Admin Analytics View",
        caption:
          "System overview of Venicara's MVC storefront, Passport.js RBAC, Razorpay wallet, and Chart.js analytics.",
        kind: "ecommerce-crm",
      },
    ],
  },
];

/**
 * FEATURED CASE-STUDY PROJECTS (Shown together cleanly in Selected Works + `/projects/[slug]`)
 */
export const featuredMiniCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "bookmyvenue",
    index: "03",
    tier: "mini",
    name: "BookMyVenue",
    subtitle: "Venue Booking Platform (Group Project, Team Lead)",
    category: "Featured Build · Marketplace · TanStack Query & Redis",
    featured: false,
    status: "Team Lead Project",
    summary:
      "Full-stack venue booking marketplace developed as Team Lead—featuring location-based discovery, real-time availability and pricing, reservation management, and server-state synchronization using React, TypeScript, TanStack Query, Node.js, MongoDB, and Redis.",
    technologies: [
      "React",
      "TypeScript",
      "React Router",
      "TanStack Query",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Redis",
    ],
    filterTags: ["React", "TypeScript", "Node.js", "MongoDB", "Redis"],
    highlights: [
      "Led team architecture and feature delivery across frontend and backend",
      "Location-based venue discovery with real-time availability & dynamic pricing",
      "Reservation management backed by Node.js, MongoDB, and Redis",
      "Server-state caching, invalidation & optimistic UI via TanStack Query",
    ],
    links: {
      github: "https://github.com/rashidnarikkodan/BookMyVenue",
    },
    previewKind: "auto",
    overview:
      "BookMyVenue is a full-stack venue booking marketplace built as a group engineering project where I served as Team Lead. It connects users searching for event spaces with venue availability, pricing rules, and reservation management.",
    problemSolved:
      "Event venue discovery often involves stale availability listings, unclear slot pricing, and slow search-to-booking state synchronization across multiple concurrent browsers.",
    personalContribution: [
      "Led a team in developing a full-stack venue booking marketplace across frontend and backend workflows.",
      "Implemented location-based venue discovery paired with real-time availability and pricing checks.",
      "Built reservation management backed by Node.js, MongoDB, and Redis.",
      "Structured server-state fetching, caching, and query invalidation with TanStack Query and React Router.",
    ],
    technologyDecisions: [
      {
        choice: "React + TypeScript + TanStack Query",
        rationale:
          "Synchronizes cached availability queries with reservation mutations so users see up-to-date slot status without manual state boilerplate.",
      },
      {
        choice: "Node.js + MongoDB + Redis",
        rationale:
          "Stores venue catalogs and reservations in MongoDB while leveraging Redis for fast availability caching and reservation responsiveness.",
      },
    ],
    architectureSummary:
      "A React + TypeScript client using React Router and TanStack Query communicates with a Node.js API coordinating MongoDB venue/reservation persistence and Redis availability state.",
    architectureLayers: [
      {
        layer: "Client & Server-State Layer",
        responsibility:
          "Location-based venue search, route navigation, and TanStack Query cache synchronization.",
        stack: "React · TypeScript · React Router · TanStack Query · Tailwind CSS",
      },
      {
        layer: "Booking & Availability API",
        responsibility:
          "Real-time availability calculation, pricing rules, and reservation management.",
        stack: "Node.js · MongoDB · Redis",
      },
    ],
    challenges: [
      {
        title: "Keeping Availability & Pricing Fresh During Active Browsing",
        problem:
          "Cached venue listings can show outdated slot availability if another user reserves a date.",
        solution:
          "Combined Redis-backed availability lookups with TanStack Query cache invalidation and background refetching on reservation mutations.",
        tradeOff:
          "Balances sub-second cached reads against targeted invalidation around booking windows.",
      },
    ],
    previewModules: [
      {
        title: "BookMyVenue System Architecture",
        caption:
          "Marketplace architecture spanning TanStack Query server-state, Node.js, MongoDB, and Redis.",
        kind: "auto",
      },
    ],
  },
  {
    slug: "aadhaarlens",
    index: "04",
    tier: "mini",
    name: "AadhaarLens",
    subtitle: "Aadhaar Card OCR Application",
    category: "Featured Build · Document AI · Tesseract OCR & Gemini API",
    featured: false,
    status: "MERN + OCR Build",
    summary:
      "MERN-based document processing application integrating Tesseract OCR and the Gemini API to extract, interpret, and present structured identity fields from front and back Aadhaar card images.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tesseract OCR",
      "Gemini API",
    ],
    filterTags: ["React", "Node.js", "MongoDB"],
    highlights: [
      "Dual-image processing for front and back Aadhaar card uploads",
      "Optical Character Recognition text extraction using Tesseract OCR",
      "Structured field interpretation and normalization via Gemini API",
      "MERN stack persistence and clean structured presentation UI",
    ],
    links: {
      live: "https://aadhaar-lens.vercel.app",
      github: "https://github.com/rashidnarikkodan/AadhaarLens",
    },
    previewKind: "auto",
    iframeDefault: true,
    overview:
      "AadhaarLens is a MERN-stack document processing application designed to turn raw front-and-back Aadhaar card images into clean, structured identity records using Tesseract OCR and the Gemini API.",
    problemSolved:
      "Raw OCR output from identity cards contains noisy layouts, mixed formatting, and split front/back information (demographics on the front, address on the back), making naive regex parsing brittle.",
    personalContribution: [
      "Built the end-to-end MERN application handling dual front-and-back Aadhaar image uploads.",
      "Integrated Tesseract OCR to extract raw text from uploaded card images.",
      "Integrated the Gemini API to interpret noisy OCR text into structured, normalized fields.",
      "Designed the React review interface to present extracted data clearly.",
    ],
    technologyDecisions: [
      {
        choice: "Tesseract OCR + Gemini API Two-Stage Pipeline",
        rationale:
          "Separates deterministic character extraction (Tesseract OCR) from semantic field structuring and normalization (Gemini API).",
      },
      {
        choice: "MERN Stack Backend",
        rationale:
          "Handles multipart image processing, external LLM orchestration, and structured extraction history cleanly in Express + MongoDB.",
      },
    ],
    architectureSummary:
      "A React client uploads front and back card images to an Express.js + Node.js pipeline that runs Tesseract OCR extraction, passes raw text to the Gemini API for structured normalization, and persists results in MongoDB.",
    architectureLayers: [
      {
        layer: "React Upload & Review UI",
        responsibility:
          "Front/back card upload workflow and structured field verification display.",
        stack: "React",
      },
      {
        layer: "OCR & LLM Structuring Pipeline",
        responsibility:
          "Image text extraction with Tesseract OCR followed by semantic field parsing via Gemini API.",
        stack: "Node.js · Express.js · Tesseract OCR · Gemini API",
      },
      {
        layer: "Document Persistence",
        responsibility:
          "Stores structured extraction payloads in MongoDB.",
        stack: "MongoDB",
      },
    ],
    challenges: [
      {
        title: "Normalizing Unpredictable OCR Text Layouts",
        problem:
          "Camera angles, lighting, and bilingual card layouts produce inconsistent line breaks and noisy OCR strings.",
        solution:
          "Used Tesseract OCR for raw text extraction and delegated layout-agnostic field interpretation (name, DOB, gender, Aadhaar number, address) to the Gemini API.",
        tradeOff:
          "Adds an API inference step after OCR, dramatically improving field accuracy over brittle regular expressions.",
      },
    ],
    previewModules: [
      {
        title: "AadhaarLens OCR & Gemini Pipeline",
        caption:
          "Two-stage MERN extraction flow combining Tesseract OCR with Gemini API structuring.",
        kind: "auto",
      },
    ],
  },
  {
    slug: "campfire",
    index: "05",
    tier: "mini",
    name: "Campfire",
    subtitle: "Real-Time Voice and Text Chat PWA",
    category: "Featured Build · WebRTC Mesh · Socket.io & Next.js 16",
    featured: false,
    status: "Real-Time PWA",
    summary:
      "Room-based real-time voice and text communication PWA engineered with Next.js 16, React 19, TypeScript, WebRTC mesh networking, Express + Socket.io signaling, Zustand, and Canvas-based audio visualization.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "WebRTC",
      "Socket.io",
      "Express",
      "Zustand",
      "Tailwind CSS",
    ],
    filterTags: ["Next.js", "React", "TypeScript", "Socket.IO"],
    highlights: [
      "WebRTC mesh networking for peer-to-peer real-time voice communication",
      "Express + Socket.io signaling server for room join/leave & ICE/SDP exchange",
      "Active-speaker detection and live Canvas-based audio visualization",
      "Zustand client state management inside a Next.js 16 + React 19 PWA",
    ],
    links: {
      live: "https://campfire.rashidnarikkodan.online",
      github: "https://github.com/rashidnarikkodan/Campfire",
    },
    previewKind: "auto",
    iframeDefault: true,
    overview:
      "Campfire is a room-based real-time voice and text communication Progressive Web App built with Next.js 16, React 19, TypeScript, WebRTC, Express, Socket.io, Zustand, and Tailwind CSS.",
    problemSolved:
      "Browser-based group voice rooms require low-latency peer signaling, clean peer lifecycle cleanup on disconnect, real-time text alongside audio, and clear visual feedback showing who is actively speaking.",
    personalContribution: [
      "Engineered a room-based real-time voice and text communication PWA using WebRTC mesh networking.",
      "Built the Express + Socket.io signaling backend for SDP offer/answer exchange, ICE candidate relay, and room text messaging.",
      "Implemented active-speaker detection and Canvas-based audio waveform/level visualization.",
      "Managed room, peer, and media state cleanly using Zustand in Next.js 16 and React 19.",
    ],
    technologyDecisions: [
      {
        choice: "WebRTC Mesh + Socket.io Signaling",
        rationale:
          "Delivers direct peer-to-peer low-latency audio streams for small rooms while using Express + Socket.io for reliable signaling and text chat.",
      },
      {
        choice: "Zustand + Canvas Audio Visualization",
        rationale:
          "Avoids React re-render bottlenecks during high-frequency Web Audio API analyser updates by drawing waveforms directly onto HTML5 Canvas.",
      },
    ],
    architectureSummary:
      "A Next.js 16 + React 19 PWA coordinates peer connections via Zustand and WebRTC mesh streams, backed by an Express + Socket.io signaling and text-room server, with Canvas rendering live audio activity.",
    architectureLayers: [
      {
        layer: "Next.js 16 PWA & Audio UI",
        responsibility:
          "Room interface, Zustand peer state, Web Audio active-speaker detection, and Canvas audio visualization.",
        stack: "Next.js 16 · React 19 · TypeScript · Zustand · Tailwind CSS",
      },
      {
        layer: "Peer Media & Signaling Layer",
        responsibility:
          "WebRTC peer-to-peer audio mesh and Express + Socket.io SDP/ICE signaling + room chat.",
        stack: "WebRTC · Express · Socket.io",
      },
    ],
    challenges: [
      {
        title: "Rendering Smooth Audio Visualizers Without Dropping Frame Rate",
        problem:
          "Updating React component state on every animation frame of Web Audio API frequency data triggers expensive re-renders.",
        solution:
          "Read Web Audio analyser buffers directly inside a requestAnimationFrame Canvas loop while keeping structural room/peer metadata in Zustand.",
        tradeOff:
          "Separates imperative Canvas drawing from declarative React UI, preserving smooth 60fps audio feedback.",
      },
    ],
    previewModules: [
      {
        title: "Campfire WebRTC & Signaling Topology",
        caption:
          "Mesh peer-to-peer voice architecture with Socket.io signaling and Canvas audio visualization.",
        kind: "auto",
      },
    ],
  },
  {
    slug: "recipesearcher",
    index: "06",
    tier: "mini",
    name: "RecipeSearcher",
    subtitle: "Recipe Discovery Platform",
    category: "Full-Stack Discovery · Spoonacular API · Infinite Scroll",
    featured: false,
    status: "Live Application",
    summary:
      "Full-stack recipe discovery application built with React, TypeScript, Node.js, and Express—integrating the Spoonacular API with user authentication, personalized favorites, advanced filtering, sorting, and infinite scrolling.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Spoonacular API",
    ],
    filterTags: ["React", "TypeScript", "Node.js"],
    highlights: [
      "Spoonacular API integration behind a TypeScript Node.js & Express backend",
      "User authentication and personalized saved favorites",
      "Advanced multi-criteria recipe filtering and sorting",
      "Infinite scrolling discovery feed in React",
    ],
    links: {
      live: "https://reciep-search.vercel.app",
      github: "https://github.com/rashidnarikkodan/ReciepSearch",
    },
    previewKind: "auto",
    iframeDefault: true,
    overview:
      "RecipeSearcher is a full-stack recipe discovery platform built with React, TypeScript, Node.js, and Express, integrating the Spoonacular API to deliver fast search, filtering, sorting, and personalized favorites.",
    problemSolved:
      "Third-party recipe APIs require safe server-side key handling, structured query parameter composition for multi-filter searches, and responsive pagination without jarring page reloads.",
    personalContribution: [
      "Developed the full-stack recipe discovery application using React, TypeScript, Node.js, and Express.",
      "Integrated the Spoonacular API with authentication and personalized favorites persistence.",
      "Implemented advanced filtering, sorting controls, and infinite scrolling across search results.",
    ],
    technologyDecisions: [
      {
        choice: "Express Proxy + TypeScript Query Contracts",
        rationale:
          "Keeps Spoonacular API credentials on the server and enforces typed filter/sort parameters between React and Node.js.",
      },
      {
        choice: "Infinite Scrolling Discovery Feed",
        rationale:
          "Loads paginated recipe batches seamlessly as users browse large result sets.",
      },
    ],
    architectureSummary:
      "A React + TypeScript client handles infinite-scroll discovery, filters, and favorites via an Express + Node.js API integrating Spoonacular and authentication.",
    architectureLayers: [
      {
        layer: "React Discovery UI",
        responsibility:
          "Infinite scrolling recipe feed, multi-filter controls, sorting, and favorites management.",
        stack: "React · TypeScript",
      },
      {
        layer: "API & Auth Layer",
        responsibility:
          "User authentication, favorites persistence, and Spoonacular API integration.",
        stack: "Node.js · Express · Spoonacular API",
      },
    ],
    challenges: [
      {
        title: "Combining Multi-Filter Queries with Infinite Scroll Pagination",
        problem:
          "Changing active filters or sort order mid-scroll can append stale page results from an earlier query.",
        solution:
          "Reset pagination offsets cleanly whenever filter or sort parameters change and keyed requests by active query state.",
        tradeOff:
          "Clears previous scroll lists on filter changes to ensure result consistency.",
      },
    ],
    previewModules: [
      {
        title: "RecipeSearcher Discovery Architecture",
        caption:
          "Full-stack React + Express recipe discovery integrated with the Spoonacular API.",
        kind: "auto",
      },
    ],
  },
];

// Preserved detailed case study for Burj Al Khaleej
const burjCaseStudy: ProjectCaseStudy = {
  slug: "burj-al-khaleej",
  index: "07",
  tier: "mini",
  name: "Burj Al Khaleej",
  subtitle: "Bakery Menu and Shop Management Platform",
  category: "React · Firebase · Cloudinary · RBAC",
  featured: false,
  status: "Live Application",
  summary:
    "Responsive bakery menu and shop management application featuring dynamic menu filtering, Firebase-based authentication and role-based access control, and Cloudinary-powered product image management.",
  technologies: [
    "React",
    "Firebase",
    "Vite",
    "Tailwind CSS",
    "Cloudinary",
    "Framer Motion",
  ],
  filterTags: ["React", "Firebase"],
  highlights: [
    "Dynamic menu filtering and responsive storefront UI",
    "Firebase-based authentication and role-based access control",
    "Cloudinary-powered product image management",
    "Framer Motion transitions and Tailwind CSS styling",
  ],
  links: {
    live: "https://burj-al-khaleej.vercel.app",
    github: "https://github.com/rashidnarikkodan/burj-al-khaleej",
  },
  previewKind: "bakery-rbac",
  iframeDefault: true,
  overview:
    "Burj Al Khaleej is a responsive bakery menu and shop management platform built with React, Vite, Tailwind CSS, Firebase, Cloudinary, and Framer Motion.",
  problemSolved:
    "Bakery storefronts require dynamic category/menu filtering, lightweight staff management with clear role boundaries, and optimized product imagery.",
  personalContribution: [
    "Built the responsive React + Vite interface with dynamic menu filtering and Framer Motion transitions.",
    "Implemented Firebase authentication and role-based access control for storefront and management workflows.",
    "Integrated Cloudinary for optimized product image upload and delivery.",
  ],
  technologyDecisions: [
    {
      choice: "React + Vite + Tailwind CSS",
      rationale:
        "Fast development feedback and responsive UI composition for menu browsing and management.",
    },
    {
      choice: "Firebase Auth + RBAC + Cloudinary",
      rationale:
        "Managed authentication and role boundaries paired with CDN-optimized bakery imagery.",
    },
  ],
  architectureSummary:
    "A React + Vite client integrated with Firebase authentication/RBAC and Cloudinary media pipelines.",
  architectureLayers: [
    {
      layer: "React UI Layer",
      responsibility:
        "Dynamic menu filtering, responsive bakery views, and Framer Motion transitions.",
      stack: "React · Vite · Tailwind CSS · Framer Motion",
    },
    {
      layer: "Auth & Media Services",
      responsibility:
        "Firebase authentication with RBAC and Cloudinary product image management.",
      stack: "Firebase · Cloudinary",
    },
  ],
  challenges: [
    {
      title: "Enforcing Role Boundaries in a Managed Backend",
      problem:
        "Client-side route guards alone do not isolate management actions from regular customers.",
      solution:
        "Paired Firebase authentication with role-based access control rules governing catalog and shop management actions.",
      tradeOff:
        "Requires strict administrative control over role assignment fields.",
    },
  ],
  previewModules: [
    {
      title: "RBAC & Cloudinary Shop View",
      caption:
        "Live Burj Al Khaleej storefront preview and RBAC + Cloudinary media flow.",
      kind: "bakery-rbac",
    },
  ],
};

// All projects unified cleanly across Selected Works, case studies, sitemap, and terminal
export const projects: ProjectCaseStudy[] = [
  ...mainProjects,
  ...featuredMiniCaseStudies,
  burjCaseStudy,
];

export const showcaseProjects: ProjectCaseStudy[] = projects;

export const miniProjects: MiniProject[] = [];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export const washqueueArchitectureLayers: ArchitectureFlowLayer[] = [
  {
    id: "booking-engine",
    index: "01",
    title: "Atomic Booking & Redis/Valkey Queue Engine",
    subtitle: "Clean Architecture monorepo · QR check-in · node-cron lifecycle",
    summary:
      "Concurrent reservation requests acquire Redis/Valkey locks and pass through a deterministic booking lifecycle state machine across customer, manager, owner, and admin apps, with node-cron handling scheduled bookings and no-shows.",
    components: [
      "Express 5",
      "Redis / Valkey",
      "MongoDB",
      "node-cron",
      "QR Check-In",
    ],
    flowSteps: [
      {
        step: "01",
        actor: "Client -> Express 5",
        action: "POST /api/bookings across customer/manager/owner/admin pnpm monorepo",
        guarantee: "Clean Architecture use-case validation & RBAC guard",
      },
      {
        step: "02",
        actor: "Booking Use Case -> Redis/Valkey",
        action: "Acquire atomic slot lock key (SET NX EX) and queue position",
        guarantee: "Prevents concurrent double-bookings on the same bay window",
      },
      {
        step: "03",
        actor: "State Machine -> MongoDB",
        action: "Persist booking lifecycle state and generate QR check-in token",
        guarantee: "Deterministic transitions from booked -> checked-in -> completed",
      },
      {
        step: "04",
        actor: "node-cron Scheduler",
        action: "Process scheduled booking activations and expired no-show windows",
        guarantee: "Reclaims unattended slots automatically without manual cleanup",
      },
    ],
    dataModelSnippet: {
      title: "Redis/Valkey Slot Lock & MongoDB Booking Index",
      language: "ts",
      code: `// Ephemeral reservation lock in Redis / Valkey
const lockKey = \`washqueue:lock:bay:\${bayId}:slot:\${slotIso}\`;
const acquired = await redis.set(lockKey, bookingDraftId, "EX", 300, "NX");

// Active bay queue ordered by slot timestamp
const queueKey = \`washqueue:queue:bay:\${bayId}\`;
await redis.zadd(queueKey, slotEpochMs, bookingId);

// MongoDB partial unique index preventing duplicate active slots
BookingSchema.index(
  { bayId: 1, slotStart: 1, status: 1 },
  { partialFilterExpression: { status: { $in: ["CONFIRMED", "IN_PROGRESS"] } } }
);`,
    },
    tradeOff:
      "Using Redis/Valkey for transient locks and queue ordering avoids hot-row contention in MongoDB while keeping MongoDB as the durable booking and billing ledger.",
  },
  {
    id: "realtime-sockets",
    index: "02",
    title: "Real-Time Queue Telemetry (Socket.io)",
    subtitle: "Room-scoped live synchronization across customer & bay apps",
    summary:
      "Customers, bay managers, and center owners receive real-time queue and QR check-in updates over Socket.io rooms whenever a booking advances through its lifecycle.",
    components: ["Socket.io Server", "Auth Handshake", "Bay Rooms", "React 19"],
    flowSteps: [
      {
        step: "01",
        actor: "React 19 -> Socket.io",
        action: "Authenticate socket connection and subscribe to bay/customer rooms",
        guarantee: "Role-scoped channels isolate tenant and customer updates",
      },
      {
        step: "02",
        actor: "Manager App -> Express 5",
        action: "Scan QR check-in and advance booking stage in state machine",
        guarantee: "RBAC verifies manager/owner permissions before mutation",
      },
      {
        step: "03",
        actor: "Use Case -> MongoDB & Redis",
        action: "Commit lifecycle milestone and reorder active Redis/Valkey queue",
        guarantee: "Durable write completes prior to WebSocket emission",
      },
      {
        step: "04",
        actor: "Socket.io -> Subscribed Rooms",
        action: "Emit queue:updated and booking:status payloads to live clients",
        guarantee: "Zero-polling UI refresh across all connected apps",
      },
    ],
    dataModelSnippet: {
      title: "Room-Scoped Queue Event Contract",
      language: "ts",
      code: `interface QueueUpdateEvent {
  bayId: string;
  bookingId: string;
  status: "CONFIRMED" | "CHECKED_IN" | "IN_BAY" | "COMPLETED" | "NO_SHOW";
  positionInQueue: number;
  updatedAt: string;
}

// Broadcast strictly after durable commit
io.to(\`bay:\${bayId}\`).emit("queue:updated", payload);
io.to(\`user:\${customerId}\`).emit("booking:status", payload);`,
    },
    tradeOff:
      "Emitting events strictly after database persistence prevents ghost UI states if a write fails, at the cost of a few milliseconds of write-before-emit latency.",
  },
  {
    id: "payments-auth",
    index: "03",
    title: "JWT / Argon2 / Google OAuth & Razorpay",
    subtitle: "Multi-role authentication, RBAC & cryptographic payment settlement",
    summary:
      "Credentials are hashed with Argon2 alongside Google OAuth and JWT authorization across customer, manager, owner, and admin roles, while Razorpay payments are verified server-side via HMAC.",
    components: ["JWT", "Argon2", "Google OAuth", "RBAC", "Razorpay"],
    flowSteps: [
      {
        step: "01",
        actor: "Auth Layer",
        action: "Verify Argon2 password digest or Google OAuth 2.0 identity token",
        guarantee: "Memory-hard hashing and federated login without plaintext secrets",
      },
      {
        step: "02",
        actor: "RBAC Middleware",
        action: "Authorize JWT role across customer, manager, owner, and admin",
        guarantee: "Least-privilege boundary enforcement per monorepo app",
      },
      {
        step: "03",
        actor: "Express 5 -> Razorpay",
        action: "Generate server-computed order and verify HMAC-SHA256 signature",
        guarantee: "Client never dictates payable totals or payment status",
      },
      {
        step: "04",
        actor: "GitHub Actions -> AWS ECR/EC2/SSM",
        action: "Build Docker images and roll out containers via AWS Systems Manager",
        guarantee: "Automated, zero-SSH production deployments",
      },
    ],
    dataModelSnippet: {
      title: "HMAC Verification & Role Authorization Guard",
      language: "ts",
      code: `const expectedSignature = crypto
  .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
  .update(\`\${razorpayOrderId}|\${razorpayPaymentId}\`)
  .digest("hex");

if (!crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature))) {
  throw new AppError("Invalid payment signature", 400);
}

export const requireRole = (...roles: Array<"CUSTOMER" | "MANAGER" | "OWNER" | "ADMIN">) =>
  (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError("Insufficient permissions", 403));
    }
    next();
  };`,
    },
    tradeOff:
      "Timing-safe HMAC verification paired with Argon2 and explicit RBAC guards guarantees both financial and authorization integrity.",
  },
  {
    id: "rag-qdrant",
    index: "04",
    title: "Qdrant & LangChain RAG Pipeline",
    subtitle: "Semantic retrieval grounded in WashQueue domain documents",
    summary:
      "User questions trigger semantic vector search against Qdrant via LangChain so LLM answers are grounded in curated WashQueue service catalogs and booking policies.",
    components: ["Qdrant Vector DB", "Vector Embeddings", "LangChain", "LLM"],
    flowSteps: [
      {
        step: "01",
        actor: "Indexing Pipeline",
        action: "Embed WashQueue service documentation and store vectors in Qdrant",
        guarantee: "Domain knowledge stays versioned and searchable",
      },
      {
        step: "02",
        actor: "User -> /api/chat",
        action: "Submit question regarding wash packages, booking rules, or queues",
        guarantee: "Validated query before embedding lookup",
      },
      {
        step: "03",
        actor: "LangChain -> Qdrant",
        action: "Retrieve top-k semantically matching context chunks from Qdrant",
        guarantee: "Prompt is anchored in factual service context",
      },
      {
        step: "04",
        actor: "LLM -> Client",
        action: "Generate grounded response constrained to retrieved Qdrant context",
        guarantee: "Prevents unsupported policy or pricing fabrication",
      },
    ],
    dataModelSnippet: {
      title: "Qdrant Vector Retrieval + LangChain Chain",
      language: "ts",
      code: `const docs = await qdrantVectorStore.similaritySearch(sanitizedQuery, 4);
const context = docs.map((d) => d.pageContent).join("\\n---\\n");

const response = await ragChain.invoke({
  context,
  question: sanitizedQuery,
  systemRule:
    "Answer strictly from the provided WashQueue context. If unknown, state what information is missing.",
});`,
    },
    tradeOff:
      "Retrieving top-k chunks from Qdrant bounds token usage and improves factual accuracy compared to ungrounded LLM generation.",
  },
];
