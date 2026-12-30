import {
  SiExpress,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";

type SkillIcon = {
  Icon: IconType;
  color: string;
};

export const skillIcons: Record<string, SkillIcon> = {
  "Next.js": { Icon: SiNextdotjs, color: "#ffffff" },
  React: { Icon: SiReact, color: "#61dafb" },
  TypeScript: { Icon: SiTypescript, color: "#3178c6" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06b6d4" },
  JavaScript: { Icon: SiJavascript, color: "#f7df1e" },
  "Node.js": { Icon: SiNodedotjs, color: "#5fa04e" },
  Express: { Icon: SiExpress, color: "#ffffff" },
  "Spring Boot": { Icon: SiSpringboot, color: "#6db33f" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169e1" },
  Git: { Icon: SiGit, color: "#f05032" },
};
