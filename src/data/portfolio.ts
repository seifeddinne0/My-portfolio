export type Skill = {
  abbreviation: string;
  name: string;
  category: string;
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  bullets: string[];
  tags: string[];
  gradient: string;
  screenshot: string;
  screenshotAlt: string;
  live: string;
  github: string;
};

export const content = {
  metadata: {
    title: "Seif Eddine Ben Achour | Web Developer",
    description:
      "Computer Science graduate specialized in modern web development, with solid hands-on experience in Next.js, React, TypeScript, and full-stack development.",
    url: "https://seif-eddine.vercel.app",
  },
  brand: "Seif Eddine",
  cv: "/cv.pdf",
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" },
  ],
  menu: {
    open: "Open menu",
    close: "Close menu",
  },
  downloadCv: "Download CV",
  hero: {
    badge: "Hi There!",
    intro: "I am ",
    name: "Seif Eddine Ben Achour",
    role: "Web developer",
    viewPortfolio: "View portfolio",
    portraitAlt: "Seif Eddine Ben Achour",
    orbitAlt: "Portrait surrounded by orbiting skills",
    orbitSkills: [
      { name: "Next.js", ring: "outer", delay: "0s" },
      { name: "Node.js", ring: "outer", delay: "-13s" },
      { name: "PostgreSQL", ring: "outer", delay: "-26s" },
      { name: "React", ring: "inner", delay: "0s" },
      { name: "TypeScript", ring: "inner", delay: "-10s" },
      { name: "Tailwind CSS", ring: "inner", delay: "-20s" },
    ],
  },
  sections: {
    about: "About Me",
    skills: "My Skills",
    portfolio: "My Portfolio",
  },
  about: {
    description:
      "Computer Science graduate specialized in modern web development, with solid hands-on experience in Next.js, React, TypeScript, and full-stack development. Skilled at designing performant, responsive, and maintainable applications, with close attention to architecture, security, and best practices. Curious, self-driven, and detail-oriented when solving technical problems.",
    facts: [
      { label: "Education", value: "Computer Science graduate" },
      { label: "Specialty", value: "Modern web development" },
      { label: "Attention to", value: "Architecture, security, best practices" },
    ],
  },
  skills: [
    { abbreviation: "N", name: "Next.js", category: "Frontend" },
    { abbreviation: "Re", name: "React", category: "Frontend" },
    { abbreviation: "TS", name: "TypeScript", category: "Frontend" },
    { abbreviation: "Tw", name: "Tailwind CSS", category: "Frontend" },
    { abbreviation: "JS", name: "JavaScript", category: "Frontend" },
    { abbreviation: "No", name: "Node.js", category: "Backend" },
    { abbreviation: "Ex", name: "Express", category: "Backend" },
    { abbreviation: "Sb", name: "Spring Boot", category: "Backend" },
    { abbreviation: "Pg", name: "PostgreSQL", category: "Database" },
    { abbreviation: "Gt", name: "Git", category: "Tools" },
  ] satisfies Skill[],
  projectsHeading: "Projects",
  projectTabsLabel: "Projects",
  projectPanelId: "project-panel",
  projectFallback: "your screenshot here",
  projectActions: {
    live: "Live Demo",
    github: "GitHub",
  },
  projects: [
    {
      slug: "agendapro",
      name: "AgendaPro",
      subtitle: "Event planning",
      tagline: "Event planning and scheduling for busy teams.",
      bullets: [
        "Built a complete event-management web application from the ground up",
        "Secure authentication with NextAuth",
        "Built to reduce friction in day-to-day planning",
      ],
      tags: ["Next.js", "React", "Tailwind", "JavaScript"],
      gradient: "linear-gradient(140deg,#1d1450,#3a1c70)",
      screenshot: "/agenda/pro5.png",
      screenshotAlt: "AgendaPro dashboard preview",
      // TODO: Replace with the live project URL.
      live: "#",
      // TODO: Replace with the project repository URL.
      github: "#",
    },
    {
      slug: "gestion-academique",
      name: "Gestion Academique",
      subtitle: "Role-based system",
      tagline: "Full academic management system with role-based access.",
      bullets: [
        "Designed a complete academic management system",
        "Built a decoupled frontend + RESTful backend architecture",
        "Core academic workflows with role-based access",
      ],
      tags: ["Next.js", "Spring Boot", "PostgreSQL", "REST API"],
      gradient: "linear-gradient(140deg,#0e2f4a,#1a6f86)",
      screenshot: "/GestionAc/GestionAc2.png",
      screenshotAlt: "Gestion Academique dashboard preview",
      // TODO: Replace with the live project URL.
      live: "#",
      // TODO: Replace with the project repository URL.
      github: "#",
    },
    {
      slug: "ai-flashcards",
      name: "AI Flashcards",
      subtitle: "AI-generated study cards",
      tagline: "Study support with AI-generated flashcards.",
      bullets: [
        "Developed a SaaS-style educational flashcard application",
        "Integrated artificial intelligence for automatic generation",
        "Multi-language support and an admin interface for category management",
      ],
      tags: ["Next.js", "React", "JavaScript", "AI"],
      gradient: "linear-gradient(140deg,#14141c,#2a2060)",
      screenshot: "/flashcards/flashcard4.png",
      screenshotAlt: "AI Flashcards study preview",
      // TODO: Replace with the live project URL.
      live: "#",
      // TODO: Replace with the project repository URL.
      github: "#",
    },
    {
      slug: "qr-generator",
      name: "QR Generator",
      subtitle: "Quick QR creation",
      tagline: "Quick QR code creation with a simple workflow.",
      bullets: [
        "Generate QR codes for multiple input types",
        "Advanced customization via Canvas API (logos, colors, visual styles)",
        "Useful for quick sharing and handoff tasks",
      ],
      tags: ["Next.js", "React", "Tailwind", "JavaScript"],
      gradient: "linear-gradient(140deg,#6d5cf0,#a99bff)",
      screenshot: "/qrcode/qr1.png",
      screenshotAlt: "QR Generator form preview",
      // TODO: Replace with the live project URL.
      live: "#",
      // TODO: Replace with the project repository URL.
      github: "#",
    },
  ] satisfies Project[],
  contact: {
    title: "Contact Me",
    links: [
      {
        type: "email",
        label: "seifbenachour.te@gmail.com",
        href: "mailto:seifbenachour.te@gmail.com",
      },
      {
        type: "github",
        label: "github.com/seifeddinne0",
        href: "https://github.com/seifeddinne0",
      },
      {
        type: "linkedin",
        label: "linkedin.com/in/seif-eddine-ben-achour",
        href: "https://linkedin.com/in/seif-eddine-ben-achour",
      },
    ],
  },
  footer: "© 2026 Seif Eddine Ben Achour. All rights reserved.",
} as const;
