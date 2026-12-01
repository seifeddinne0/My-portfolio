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
      { name: "Spring Boot", ring: "inner", delay: "-16s" },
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
  projectCategoryLabel: "Project categories",
  projectCategories: {
    fullStack: "Full Stack Projects",
    freelance: "Freelance Projects",
  },
  freelanceProjectsEmpty: "Freelance projects will appear here soon.",
  projectActions: {
    live: "Live Demo",
    github: "GitHub",
  },
  fullStackProjects: [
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
      screenshot: "/agenda/Agenda.png",
      screenshotAlt: "AgendaPro dashboard preview",
      // TODO: Replace with the live project URL.
      live: "https://agenda-pro-beige.vercel.app/",
      // TODO: Replace with the project repository URL.
      github: "https://github.com/seifeddinne0/AgendaPro",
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
      live: "https://gestion-academique.vercel.app/",
      // TODO: Replace with the project repository URL.
      github: "https://github.com/seifeddinne0/PFE-backend",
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
      screenshot: "/flashcards/flashcards.png",
      screenshotAlt: "AI Flashcards study preview",
      // TODO: Replace with the live project URL.
      live: "https://flashcards-web-app-two.vercel.app/",
      // TODO: Replace with the project repository URL.
      github: "https://github.com/seifeddinne0/Flashcards-web-app",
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
      screenshot: "/qrcode/qr.png",
      screenshotAlt: "QR Generator form preview",
      // TODO: Replace with the live project URL.
      live: "https://qr-generator-six-gamma.vercel.app/",
      // TODO: Replace with the project repository URL.
      github: "https://github.com/seifeddinne0/QR-generator",
    },
  ] satisfies Project[],
  freelanceProjects: [
    {
      slug: "brooks-coffee-menu",
      name: "Brooks Menu",
      subtitle: "Digital menu for a coffee shop",
      tagline:
        "A mobile-first digital menu for a coffee shop.",
      bullets: [
        "Clean category navigation for coffee, cold drinks, and pastries",
        "Fast and responsive for scanning from a QR code at the table",
        "Warm, branded design matching the cafe's identity",
      ],
      tags: ["React", "Tailwind CSS", "Responsive Design", "QR Menu"],
      gradient: "linear-gradient(140deg,#38251d,#9d6947)",
      screenshot: "/projects/brooks-menu.png",
      screenshotAlt: "Brooks Coffee digital menu preview",
      live: "https://brooks-nabeul.netlify.app/",
      github: "",
    },
    {
      slug: "the-garden-menu",
      name: "The Garden Menu",
      subtitle: "Online menu for a coffee shop",
      tagline:
        " A fresh, easy-to-browse online menu for a café.",
      bullets: [
        "Visual layout with a green, garden-style identity",
        "Organized sections with prices and item descriptions",
        "Smooth mobile experience for in-cafe browsing",
      ],
      tags: ["React", "Tailwind CSS", "UI Design", "Responsive"],
      gradient: "linear-gradient(140deg,#193d2d,#7ba77c)",
      screenshot: "/projects/the-garden-menu.png",
      screenshotAlt: "The Garden online menu preview",
      live: "https://the-garden-coffee.netlify.app/",
      github: "",
    },
    {
      slug: "elvi",
      name: "ELVI",
      subtitle: "Espace Des Langues Vivantes, Nabeul",
      tagline:
        "A landing page that turns visitors into language students.",
      bullets: [
        "Conversion-focused structure with courses, benefits, and contact CTA",
        "Clear presentation of the languages and programs offered",
        "Modern, trustworthy design aimed at students and parents",
      ],
      tags: ["Next.js", "Tailwind CSS", "Landing Page", "SEO", "Responsive"],
      gradient: "linear-gradient(140deg,#122946,#335d85)",
      screenshot: "/projects/elvi-landing.png",
      screenshotAlt: "ELVI language school landing page preview",
      live: "https://elvi-landing.netlify.app/",
      github: "",
    },
    {
      slug: "sushi-co-menu",
      name: "Sushi&Co Menu",
      subtitle: "Online menu for a sushi restaurant",
      tagline:
        "A sleek, modern online menu for a sushi restaurant.",
      bullets: [
        "Menu grouped by type, including maki, nigiri, sets, and drinks",
        "Bold, food-first visuals with a dark, modern style",
        "Easy to extend later with online ordering",
      ],
      tags: ["React", "Tailwind CSS", "UI/UX", "Responsive"],
      gradient: "linear-gradient(140deg,#171717,#8e292b)",
      screenshot: "/projects/sushi-co-menu.png",
      screenshotAlt: "Sushi&Co online menu preview",
      live: "https://sushi-co-nabeul.netlify.app/",
      github: "",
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
