"use client"

import Portfoliocard from "./Portfoliocard";
import Horizontaline from "./Horizontaline";

const portfolioItems = [
  {
    title: "AgendaPro",
    tagline: "Event planning and scheduling for busy teams.",
    bullets: [
      "Built a complete event-management web application from the ground up",
      "Secure authentication with NextAuth",
      "Built to reduce friction in day-to-day planning",
    ],
    stack: ["Next.js", "React", "Tailwind", "JavaScript"],
    images: [
      { src: "/agenda/pro5.png", alt: "AgendaPro dashboard preview" },
      { src: "/agenda/pro6.png", alt: "AgendaPro calendar preview" },
      { src: "/agenda/pro7.png", alt: "AgendaPro event preview" },
      { src: "/agenda/pro8.png", alt: "AgendaPro settings preview" },
    ],
    demoLink: "https://agenda-pro-beige.vercel.app/",
    githubLink: "https://github.com/seifeddinne0/AgendaPro",
  },
  {
    title: "Gestion Academique",
    tagline: "Full academic management system with role-based access.",
    bullets: [
      "Designed a complete academic management system",
      "Built a decoupled frontend + RESTful backend architecture",
      "Core academic workflows with role-based access",
    ],
    stack: ["Next.js", "Spring Boot", "PostgreSQL", "REST API"],
    images: [
      { src: "/GestionAc/GestionAc2.png", alt: "Gestion Academique dashboard preview" },
      { src: "/GestionAc/GestionAc1.png", alt: "Gestion Academique absences preview" },
      { src: "/GestionAc/GestionAc3.png", alt: "Gestion Academique chat preview" },
      { src: "/GestionAc/GestionAc4.png", alt: "Gestion Academique results preview" },
    ],
    demoLink: "https://gestion-academique.vercel.app/",
    githubLink: "https://github.com/seifeddinne0/PFE-front-end",
  },
  {
    title: "AI Flashcards",
    tagline: "Study support with AI-generated flashcards.",
    bullets: [
      "Developed a SaaS-style educational flashcard application",
      "Integrated artificial intelligence for automatic generation",
      "Multi-language support and an admin interface for category management",
    ],
    stack: ["Next.js", "React", "JavaScript", "AI"],
    images: [
      { src: "/flashcards/flashcard4.png", alt: "AI Flashcards study preview" },
      { src: "/flashcards/flashcard5.png", alt: "AI Flashcards deck preview" },
      { src: "/flashcards/flashcard6.png", alt: "AI Flashcards answer preview" },
      { src: "/flashcards/flashcard7.png", alt: "AI Flashcards categories preview" },
    ],
    demoLink: "https://flashcards-web-app-two.vercel.app/",
    githubLink: "https://github.com/seifeddinne0/Flashcards-web-app",
  },
  {
    title: "QR Generator",
    tagline: "Quick QR code creation with a simple workflow.",
    bullets: [
      "Generate QR codes for multiple input types",
      "Advanced customization via Canvas API (logos, colors, visual styles)",
      "Useful for quick sharing and handoff tasks",
    ],
    stack: ["Next.js", "React", "Tailwind", "JavaScript"],
    images: [
      { src: "/qrcode/qr1.png", alt: "QR Generator form preview" },
      { src: "/qrcode/qr2.png", alt: "QR Generator customization preview" },
      { src: "/qrcode/qr3.png", alt: "QR Generator result preview" },
      { src: "/qrcode/qr1.png", alt: "QR Generator form preview" },
    ],
    demoLink: "https://qr-generator-six-gamma.vercel.app/",
    githubLink: "https://github.com/seifeddinne0/QR-generator",
  },
];

function Portfolio() {
  const isOddItemCount = portfolioItems.length % 2 === 1;

  return (
    <section className="mt-5 mb-5 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8" >
      <Horizontaline>
        <h1 className="mx-2 text-2xl montserrat text-center text-red-600">My Portfolio</h1>
      </Horizontaline>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:justify-items-center">
        {portfolioItems.map((item, index) => {
          const isLastOddCard = isOddItemCount && index === portfolioItems.length - 1;

          return (
            <Portfoliocard
              key={item.title}
              {...item}
              className={isLastOddCard ? "lg:col-span-2 lg:w-full lg:max-w-[38rem]" : "w-full"}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Portfolio;