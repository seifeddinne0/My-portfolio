import { content } from "../../data/portfolio";
import SectionTitle from "./SectionTitle";
import SkillTile from "./SkillTile";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionTitle>{content.sections.skills}</SectionTitle>
        <div className="tiles">
          {content.skills.map((skill) => (
            <SkillTile key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
