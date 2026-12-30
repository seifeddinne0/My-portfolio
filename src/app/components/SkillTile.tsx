"use client";

import type { PointerEvent } from "react";
import type { Skill } from "../../data/portfolio";
import { skillIcons } from "./skillIcons";

export default function SkillTile({ skill }: { skill: Skill }) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  };
  const { Icon, color } = skillIcons[skill.name];

  return (
    <div
      className="tile"
      role="img"
      aria-label={`${skill.name}, ${skill.category}`}
      onPointerMove={handlePointerMove}
    >
      <Icon aria-hidden="true" style={{ color }} />
    </div>
  );
}
