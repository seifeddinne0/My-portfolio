import Image from "next/image";
import type { CSSProperties } from "react";
import { content } from "../../data/portfolio";
import { skillIcons } from "./skillIcons";

type OrbitStyle = CSSProperties & { "--d": string };

export default function Orbit() {
  return (
    <div className="orbit" role="img" aria-label={content.hero.orbitAlt}>
      <div className="ring r1" />
      <div className="ring r2" />
      <div className="core">
        <Image
          src="/profile-picture.png"
          alt={content.hero.portraitAlt}
          fill
          priority
          sizes="(max-width: 960px) 140px, 210px"
        />
      </div>
      {content.hero.orbitSkills.map((skill) => {
        const { Icon, color } = skillIcons[skill.name];

        return (
          <div
            className={`o ${skill.ring === "outer" ? "a" : "b"}`}
            key={skill.name}
            style={{ "--d": skill.delay } as OrbitStyle}
          >
            <span style={{ "--d": skill.delay } as OrbitStyle}>
              <Icon aria-hidden="true" style={{ color }} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
