import { content } from "../../data/portfolio";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionTitle>{content.sections.about}</SectionTitle>
        <div className="about">
          <div className="glass">
            <p>{content.about.description}</p>
          </div>
          <div className="facts">
            {content.about.facts.map((fact) => (
              <div className="glass fact" key={fact.label}>
                <small>{fact.label}</small>
                <b>{fact.value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
