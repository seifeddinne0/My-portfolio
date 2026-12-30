import { content } from "../../data/portfolio";
import Button from "./Button";
import Orbit from "./Orbit";

export default function Hero() {
  return (
    <header className="wrap hero">
      <div className="hero-copy">
        <div className="hi">
          <i />
          {content.hero.badge}
        </div>
        <Orbit />
        <h1>
          {content.hero.intro}
          <span>{content.hero.name}</span>
        </h1>
        <div className="role">{content.hero.role}</div>
        <div className="cta">
          <Button href={content.cv} variant="primary" download>
            {content.downloadCv}
          </Button>
          <Button href="#portfolio">{content.hero.viewPortfolio}</Button>
        </div>
      </div>
    </header>
  );
}
