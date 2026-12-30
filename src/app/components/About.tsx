import { FiBookOpen, FiCode, FiHeart } from "react-icons/fi";
import { content } from "../../data/portfolio";
import SectionTitle from "./SectionTitle";

const factIcons = {
  education: FiBookOpen,
  focus: FiCode,
  values: FiHeart,
};

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionTitle>{content.sections.about}</SectionTitle>
        <div className="about">
          <div className="glass about-intro">
            <span className="about-kicker">{content.about.eyebrow}</span>
            <h3>{content.about.headline}</h3>
            <p>{content.about.description}</p>
          </div>
          <div className="facts">
            {content.about.facts.map((fact) => {
              const Icon = factIcons[fact.icon];

              return (
                <div className="glass fact" key={fact.label}>
                  <span className="fact-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <small>{fact.label}</small>
                    <b>{fact.value}</b>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
