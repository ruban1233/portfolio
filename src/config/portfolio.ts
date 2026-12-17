export type NavSectionId = "home" | "about" | "skills" | "projects" | "contact";

export interface NavItemConfig {
  id: NavSectionId;
  label: string;
  /** Target normalized scroll progress [0..1] on the pinned desktop stage */
  desktopProgress: number;
}

export type SkillIconKey = "code" | "cpu" | "database" | "trending";

export interface SkillModuleConfig {
  id: string;
  title: string;
  icon: SkillIconKey;
  subtitle: string;
  summary: string;
  capabilities: string[];
  stack: string[];
}

export interface ProjectConfig {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  summary: string;
  architecture: string[];
  stack: string[];
  /** Configure real URLs when deploying; null keeps the card safely non-external */
  liveUrl: string | null;
  repoUrl: string | null;
}

export interface SocialLinkConfig {
  id: "github" | "linkedin" | "instagram" | "email";
  label: string;
  /** Set a real profile URL or mailto address when configuring the site */
  href: string | null;
  displayValue: string;
}

export interface PortfolioConfig {
  brand: {
    name: string;
    role: string;
  };
  navigation: NavItemConfig[];
  hero: {
    greeting: string;
    name: string;
    credential: string;
    role: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    introChapters: {
      timeLabel: string;
      title: string;
      description: string;
    }[];
  };
  sync: {
    loadingLabel: string;
    readyLabel: string;
  };
  skills: SkillModuleConfig[];
  projectsHeading: string;
  projects: ProjectConfig[];
  contact: {
    headlinePrefix: "Let’s Build",
    headlineBreak: "Something",
    headlineHighlight: "Together",
    subtitle: "Open to collaborations, projects and opportunities.",
    primaryCta: "Contact Me",
    emailAddress: string;
    phoneDisplay: string;
    phoneHref: string;
    instagramHandle: string;
    instagramUrl: string;
    socialLinks: SocialLinkConfig[];
    processChecklist: string[];
  };
  assets: {
    desktop: {
      scene1: string;
      scene2: string;
      scene3: string;
      introLastFrame: string;
      developerPortrait: string;
      aiCloseup: string;
      scanlinePattern: string;
    };
    mobile: {
      scene1: string;
      scene2: string;
      scene3: string;
      introLastFrame: string;
    };
    videos: {
      desktop: string;
      mobile: string;
      posterDesktop: string;
      posterMobile: string;
    };
    turnSequence: string[];
  };
}

export const portfolioConfig: PortfolioConfig = {
  brand: {
    name: "Santhas",
    role: "Developer 2.0",
  },
  navigation: [
    { id: "home", label: "Home", desktopProgress: 0.0 },
    { id: "about", label: "About", desktopProgress: 0.34 },
    { id: "skills", label: "Skills", desktopProgress: 0.47 },
    { id: "projects", label: "Projects", desktopProgress: 0.62 },
    { id: "contact", label: "Contact", desktopProgress: 0.96 },
  ],
  hero: {
    greeting: "Hi, I’m",
    name: "Santhas",
    credential: "AI Engineer · B.E. CSE Student (2026)",
    role: "Developer 2.0",
    tagline: "Building intelligent, real-world solutions with code.",
    primaryCta: "Explore",
    secondaryCta: "Watch Intro",
    introChapters: [
      {
        timeLabel: "00:00",
        title: "Human + AI Synthesis",
        description:
          "Software engineering evolved from static interfaces to collaborative, intelligent systems designed around real user intent.",
      },
      {
        timeLabel: "00:12",
        title: "Full-Stack Architecture",
        description:
          "Combining responsive interfaces, resilient APIs, structured data layers, and production cloud automation.",
      },
      {
        timeLabel: "00:24",
        title: "Portal to Collaboration",
        description:
          "From initial concept to deployment, every system is crafted for clarity, speed, and maintainability.",
      },
    ],
  },
  sync: {
    loadingLabel: "System Syncing...",
    readyLabel: "Modules Online",
  },
  skills: [
    {
      id: "development",
      title: "Development",
      icon: "code",
      subtitle: "Modern Web & Application Engineering",
      summary:
        "Designing responsive, accessible interfaces and typed backend services with clean modular architecture.",
      capabilities: [
        "App Router & server-first React architecture",
        "Type-safe API design and state orchestration",
        "GPU-accelerated motion and interactive UI systems",
      ],
      stack: ["TypeScript", "Next.js", "React", "Node.js", "Tailwind CSS"],
    },
    {
      id: "ai-ml",
      title: "AI / ML",
      icon: "cpu",
      subtitle: "Applied Intelligence & Model Integration",
      summary:
        "Integrating language models, structured reasoning workflows, and retrieval pipelines into practical user tools.",
      capabilities: [
        "Streaming assistant interfaces and tool orchestration",
        "Semantic search and vector retrieval pipelines",
        "Prompt evaluation and latency-aware routing",
      ],
      stack: ["Python", "LLM Workflows", "Embeddings", "RAG", "Function Calling"],
    },
    {
      id: "databases",
      title: "Databases",
      icon: "database",
      subtitle: "Structured Storage & Query Reliability",
      summary:
        "Modeling relational schemas, caching tiers, and real-time data flows built for consistency and speed.",
      capabilities: [
        "Normalized relational schema and migration design",
        "Indexed query optimization and caching layers",
        "Transactional integrity across application services",
      ],
      stack: ["PostgreSQL", "Redis", "SQL", "Prisma", "Vector Indexes"],
    },
    {
      id: "trading-risk",
      title: "Trading & Risk",
      icon: "trending",
      subtitle: "Indian Options, Crypto & Financial Risk Management",
      summary:
        "Applying quantitative analysis and structured loss-reduction strategies across Indian option trading, cryptocurrency markets, and financial risk management.",
      capabilities: [
        "Indian option trading workflows and position planning",
        "Cryptocurrency market analysis and trend monitoring",
        "Financial risk management, volatility assessment, and capital protection",
      ],
      stack: [
        "Option Trading (Indian)",
        "Cryptocurrency",
        "Financial Risk Management",
        "Volatility Analysis",
        "Python Data Models",
      ],
    },
  ],
  projectsHeading: "Projects",
  projects: [
    {
      id: "real-estate-platform",
      title: "Real Estate Platform",
      category: "Full-Stack Web Platform",
      thumbnail: "/assets/projects/real-estate-platform.webp",
      summary:
        "Interactive property discovery and listing architecture featuring high-resolution architectural visuals, structured filtering, and responsive inquiry workflows.",
      architecture: [
        "Server-rendered listing catalog with instant client-side filter synchronization",
        "Image-optimized architectural gallery pipeline with AVIF/WebP delivery",
        "Modular search index designed for location, budget, and property metadata",
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
      liveUrl: null,
      repoUrl: null,
    },
    {
      id: "analytics-dashboard",
      title: "Analytics Dashboard",
      category: "Telemetry & Data Visualization",
      thumbnail: "/assets/projects/analytics-dashboard.webp",
      summary:
        "High-contrast real-time metrics workspace designed to surface system telemetry, conversion trends, and operational alerts with clarity.",
      architecture: [
        "Low-overhead chart rendering with synchronized time-window controls",
        "Segmented KPI summaries paired with anomaly highlight indicators",
        "Cached aggregation endpoints for responsive filtering across datasets",
      ],
      stack: ["React", "TypeScript", "Canvas Charts", "Redis"],
      liveUrl: null,
      repoUrl: null,
    },
    {
      id: "ai-assistant",
      title: "AI Assistant",
      category: "Conversational & Agentic Interface",
      thumbnail: "/assets/projects/ai-assistant.webp",
      summary:
        "Multimodal conversational workspace pairing streaming responses with structured context cards, tool execution feedback, and human-in-the-loop controls.",
      architecture: [
        "Streaming token pipeline with deterministic UI state transitions",
        "Context-aware memory retrieval and structured tool invocation panels",
        "Keyboard-first command workflow and accessible transcript layout",
      ],
      stack: ["TypeScript", "AI SDK", "Vector Search", "WebSockets"],
      liveUrl: null,
      repoUrl: null,
    },
    {
      id: "cloud-infrastructure-mesh",
      title: "Cloud Mesh Console",
      category: "Distributed Infrastructure",
      thumbnail: "/assets/projects/cloud-devops.webp",
      summary:
        "Configurable deployment topology monitor for visualizing service health, edge routing paths, and automated rollout pipelines.",
      architecture: [
        "Interactive node-link topology visualization across service regions",
        "Automated deployment verification and environment configuration checks",
        "Zero-downtime rollout indicators with instant rollback triggers",
      ],
      stack: ["Docker", "Node.js", "Edge Routing", "CI/CD"],
      liveUrl: null,
      repoUrl: null,
    },
  ],
  contact: {
    headlinePrefix: "Let’s Build",
    headlineBreak: "Something",
    headlineHighlight: "Together",
    subtitle: "Open to collaborations, projects and opportunities.",
    primaryCta: "Contact Me",
    emailAddress: "rubansanthas@gmail.com",
    phoneDisplay: "+91 6379275416",
    phoneHref: "tel:+916379275416",
    instagramHandle: "_.santhas_",
    instagramUrl: "https://www.instagram.com/_.santhas_?avpt=M2MwcjloaWRxNGZ1",
    socialLinks: [
      {
        id: "github",
        label: "GitHub profile — ruban1233",
        href: "https://github.com/ruban1233",
        displayValue: "github.com/ruban1233",
      },
      {
        id: "linkedin",
        label: "LinkedIn profile — santhasruban",
        href: "https://www.linkedin.com/in/santhasruban/",
        displayValue: "linkedin.com/in/santhasruban",
      },
      {
        id: "instagram",
        label: "Instagram profile — _.santhas_",
        href: "https://www.instagram.com/_.santhas_?avpt=M2MwcjloaWRxNGZ1",
        displayValue: "@_.santhas_",
      },
      {
        id: "email",
        label: "Email rubansanthas@gmail.com",
        href: "mailto:rubansanthas@gmail.com",
        displayValue: "rubansanthas@gmail.com",
      },
    ],
    processChecklist: ["Ideate", "Design", "Develop", "Deploy"],
  },
  assets: {
    desktop: {
      scene1: "/assets/scenes/scene-1-hero.webp",
      scene2: "/assets/scenes/scene-2-lab.webp",
      scene3: "/assets/scenes/scene-3-portal.webp",
      introLastFrame: "/assets/scenes/intro-last-frame.webp",
      developerPortrait: "/assets/characters/santhas-portrait.webp",
      aiCloseup: "/assets/holograms/ai-closeup.webp",
      scanlinePattern: "/assets/effects/scanline-pattern.png",
    },
    mobile: {
      scene1: "/assets/mobile/scene-1-mobile.webp",
      scene2: "/assets/mobile/scene-2-mobile.webp",
      scene3: "/assets/mobile/scene-3-mobile.webp",
      introLastFrame: "/assets/mobile/intro-last-frame-mobile.webp",
    },
    videos: {
      desktop: "/assets/videos/intro-desktop.mp4",
      mobile: "/assets/videos/intro-mobile.mp4",
      posterDesktop: "/assets/scenes/intro-last-frame.webp",
      posterMobile: "/assets/mobile/intro-last-frame-mobile.webp",
    },
    turnSequence: [
      "/assets/sequences/turn_00.webp",
      "/assets/sequences/turn_01.webp",
      "/assets/sequences/turn_02.webp",
      "/assets/sequences/turn_03.webp",
      "/assets/sequences/turn_04.webp",
      "/assets/sequences/turn_05.webp",
      "/assets/sequences/turn_06.webp",
      "/assets/sequences/turn_07.webp",
      "/assets/sequences/turn_08.webp",
      "/assets/sequences/turn_09.webp",
    ],
  },
};
