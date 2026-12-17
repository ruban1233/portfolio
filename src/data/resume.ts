export type MagicBoxId =
  | "about"
  | "skills"
  | "experience"
  | "interests"
  | "education"
  | "projects"
  | "ncc"
  | "contact";

export type MagicBoxTheme = "red" | "cyan";

export type MagicBoxSide = "left" | "right";

export interface MagicBoxMeta {
  id: MagicBoxId;
  title: string;
  shortSubtitle: string;
  theme: MagicBoxTheme;
  side: MagicBoxSide;
}

export type SkillTechId =
  | "python"
  | "javascript"
  | "html"
  | "css"
  | "react"
  | "dsa"
  | "algorithms"
  | "powerbi"
  | "git"
  | "github"
  | "options"
  | "crypto"
  | "risk";

export interface ResumeSkillGroup {
  category: string;
  items: {
    name: string;
    techId: SkillTechId;
  }[];
}

export interface ResumeEducationItem {
  institution: string;
  degreeOrLevel: string;
  durationOrYear: string;
  metricLabel: string;
  metricValue: string;
  highlightYear?: boolean;
  highlightMetric?: boolean;
}

export interface ResumeExperienceItem {
  id: string;
  position: string;
  company: string;
  employmentType: string;
  duration: string;
  location: string;
  isCurrent?: boolean;
  skills: string[];
  responsibilities?: string[];
}

export interface ResumeProjectItem {
  code: string;
  title: string;
  description: string;
  features: string[];
  iconType: "chatbot" | "risk";
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface ResumeInterestItem {
  title: string;
  kind: "python" | "risk" | "bi" | "finance";
}

export const resumeData = {
  identity: {
    name: "SHANTHASHRUBAN T",
    profileLabel: "DEVELOPER PROFILE",
    designation: "Computer Science & Engineering",
    aboutDesignation: "Computer Science & Engineering | Developer",
    instruction: "Explore my professional journey. Select a module to reveal.",
    portraitSrc: "/images/about-profile.webp?v=3",
    portraitAlt:
      "SHANTHASHRUBAN T wearing a white shirt, black trousers and silver wristwatch inside a red and cyan holographic AI environment",
  },
  resumePdfUrl: "/assets/SHANTHASHRUBAN_T_Resume.pdf",
  highlights: [
    { label: "7.01", sublabel: "CGPA", accent: "cyan" as MagicBoxTheme },
    { label: "2026", sublabel: "Graduation", accent: "cyan" as MagicBoxTheme },
    { label: "2 Featured", sublabel: "Projects", accent: "red" as MagicBoxTheme },
    {
      label: "NCC Air Wing",
      sublabel: "Cadet",
      accent: "cyan" as MagicBoxTheme,
    },
  ],
  magicBoxes: [
    {
      id: "about",
      title: "About Me",
      shortSubtitle: "Profile & Objective",
      theme: "red",
      side: "left",
    },
    {
      id: "skills",
      title: "Technical Skills",
      shortSubtitle: "Code, CS & Tools",
      theme: "red",
      side: "left",
    },
    {
      id: "experience",
      title: "Experience",
      shortSubtitle: "CHIND.AI & Internships",
      theme: "red",
      side: "left",
    },
    {
      id: "interests",
      title: "Interests",
      shortSubtitle: "AI, Data & Finance",
      theme: "red",
      side: "left",
    },
    {
      id: "education",
      title: "Education",
      shortSubtitle: "B.E. CSE (2022–2026)",
      theme: "cyan",
      side: "right",
    },
    {
      id: "projects",
      title: "Projects",
      shortSubtitle: "2 Featured Systems",
      theme: "cyan",
      side: "right",
    },
    {
      id: "ncc",
      title: "NCC & Achievements",
      shortSubtitle: "Air Wing & RDC 2",
      theme: "cyan",
      side: "right",
    },
    {
      id: "contact",
      title: "Contact",
      shortSubtitle: "Direct Channels",
      theme: "cyan",
      side: "right",
    },
  ] satisfies MagicBoxMeta[],
  about: {
    careerObjective:
      "Seeking a challenging position at a reputed firm where I aim to work diligently and impart my knowledge, leveraging my teaching expertise to foster academic excellence in students, while enriching my experience and learning skills as I contribute my best.",
  },
  skills: [
    {
      category: "Programming and Development",
      items: [
        { name: "Python", techId: "python" },
        { name: "JavaScript", techId: "javascript" },
        { name: "HTML", techId: "html" },
        { name: "CSS", techId: "css" },
        { name: "React.js", techId: "react" },
      ],
    },
    {
      category: "Computer Science Fundamentals",
      items: [
        { name: "Data Structures", techId: "dsa" },
        { name: "Algorithms", techId: "algorithms" },
      ],
    },
    {
      category: "Data and Development Tools",
      items: [
        { name: "Power BI", techId: "powerbi" },
        { name: "Git", techId: "git" },
        { name: "GitHub", techId: "github" },
      ],
    },
    {
      category: "Trading and Financial Risk Management",
      items: [
        { name: "Option Trading (Indian)", techId: "options" },
        { name: "Cryptocurrency", techId: "crypto" },
        { name: "Financial Risk Management", techId: "risk" },
      ],
    },
  ] satisfies ResumeSkillGroup[],
  education: [
    {
      institution: "Sengunthar Engineering College",
      degreeOrLevel: "B.E. Computer Science and Engineering",
      durationOrYear: "2022–2026",
      metricLabel: "CGPA",
      metricValue: "7.01",
      highlightYear: true,
      highlightMetric: true,
    },
    {
      institution: "Bharathi Educational Institutions",
      degreeOrLevel: "HSC",
      durationOrYear: "2022",
      metricLabel: "Score",
      metricValue: "72%",
    },
    {
      institution: "Bharathi Educational Institutions",
      degreeOrLevel: "SSLC",
      durationOrYear: "2020",
      metricLabel: "Score",
      metricValue: "62%",
    },
  ] satisfies ResumeEducationItem[],
  experiences: [
    {
      id: "chind-ai",
      position: "Artificial Intelligence Engineer",
      company: "CHIND.AI",
      employmentType: "Full-time",
      duration: "Oct 2026 – Present",
      location: "Hosur, Tamil Nadu, India · On-site",
      isCurrent: true,
      skills: ["Python (Programming Language)", "JavaScript"],
    },
    {
      id: "vaagai-tech",
      position: "PHP Backend Developer",
      company: "Vaagai Technologies Private Limited",
      employmentType: "Internship",
      duration: "Jun 2026 – Sep 2026 · 4 mos",
      location: "Namakkal, Tamil Nadu, India · On-site",
      skills: ["PHP", "MySQL"],
    },
    {
      id: "techgen",
      position: "Data Entry Specialist",
      company: "Techgen Technical Engineering",
      employmentType: "Internship",
      duration: "Sep 2024 – Apr 2025 · 8 mos",
      location: "India · Hybrid",
      skills: ["Microsoft Office", "Billing Systems"],
      responsibilities: [
        "Preparation of quotations for machinery materials.",
        "Preparation of tax invoices.",
        "Documentation of machinery materials used for milk storage tanks.",
      ],
    },
  ] satisfies ResumeExperienceItem[],
  projects: [
    {
      code: "Project 01",
      title: "AI Customer Support Chatbot",
      description:
        "Developed an AI-powered chatbot to provide automated customer support. The chatbot understands user queries, provides relevant responses and escalates complex issues to human support agents.",
      features: [
        "Automated customer support",
        "Intelligent query handling",
        "Relevant responses",
        "Human support escalation",
      ],
      iconType: "chatbot",
      githubUrl: null,
      liveUrl: null,
    },
    {
      code: "Project 02",
      title: "Smart Risk Management & Investment Planner",
      description:
        "Developed an AI-powered risk analysis system using Python and live market data to help traders evaluate market risk through volatility and sentiment-based models.",
      features: [
        "Interactive financial dashboard",
        "Traffic-light risk meter",
        "Automated risk alerts",
        "Market-shock simulations",
        "Investment risk analysis",
      ],
      iconType: "risk",
      githubUrl: null,
      liveUrl: null,
    },
  ] satisfies ResumeProjectItem[],
  interests: [
    { title: "Data handling in Python.", kind: "python" },
    {
      title:
        "Smart Risk Management and Loss Reduction Tools for the Indian Share Market.",
      kind: "risk",
    },
    { title: "Power BI Dashboards.", kind: "bi" },
    { title: "Financial Data Visualization.", kind: "finance" },
  ] satisfies ResumeInterestItem[],
  ncc: {
    activity: "NCC — Air Wing Cadet",
    achievement:
      "Attended Republic Day Camp Training 2 in NCC, conducted by the Directorate General of NCC.",
  },
  contact: {
    name: "SHANTHASHRUBAN T",
    email: "rubansanthas@gmail.com",
    emailHref: "mailto:rubansanthas@gmail.com",
    phone: "+91 6379275416",
    phoneHref: "tel:+916379275416",
    instagramHandle: "_.santhas_",
    instagramHref: "https://www.instagram.com/_.santhas_?avpt=M2MwcjloaWRxNGZ1",
  },
} as const;
