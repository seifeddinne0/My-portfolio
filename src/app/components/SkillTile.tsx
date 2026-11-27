"use client";

import type { PointerEvent } from "react";
import type { Skill } from "../../data/portfolio";

export default function SkillTile({ skill }: { skill: Skill }) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  };

  return (
    <div className="tile" onPointerMove={handlePointerMove}>
      <i>{skill.abbreviation}</i>
      <div>
        <b>{skill.name}</b>
        <span>{skill.category}</span>
      </div>
    </div>
  );
}
