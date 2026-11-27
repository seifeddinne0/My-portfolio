"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { content } from "../../data/portfolio";
import Button from "./Button";
import SectionTitle from "./SectionTitle";

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenshotMissing, setScreenshotMissing] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const project = content.projects[activeIndex];

  const selectProject = (index: number, focus = false) => {
    setActiveIndex(index);
    setScreenshotMissing(false);
    const tab = tabRefs.current[index];
    const tabList = tabListRef.current;

    if (tab && tabList) {
      if (tabList.scrollWidth > tabList.clientWidth) {
        const left = tab.offsetLeft - (tabList.clientWidth - tab.offsetWidth) / 2;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        tabList.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
      }
      if (focus) tab.focus({ preventScroll: true });
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = activeIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (activeIndex + 1) % content.projects.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (activeIndex - 1 + content.projects.length) % content.projects.length;
    } else {
      return;
    }

    event.preventDefault();
    selectProject(nextIndex, true);
  };

  return (
    <section id="portfolio">
      <div className="wrap">
        <SectionTitle>{content.sections.portfolio}</SectionTitle>
        <div className="show">
          <div
            className="tabs"
            role="tablist"
            aria-label={content.projectTabsLabel}
            ref={tabListRef}
          >
            {content.projects.map((item, index) => (
              <button
                key={item.slug}
                className="tab"
                id={`tab-${item.slug}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls={content.projectPanelId}
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => selectProject(index)}
                onKeyDown={handleTabKeyDown}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
              >
                {item.name}
                <small>{item.subtitle}</small>
              </button>
            ))}
          </div>
          <div
            className="glass view"
            id={content.projectPanelId}
            role="tabpanel"
            aria-labelledby={`tab-${project.slug}`}
            tabIndex={0}
          >
            <div className="win fade" key={`${project.slug}-image`}>
              <div className="bar">
                <i />
                <i />
                <i />
              </div>
              <div
                className={`scr${screenshotMissing ? " screenshot-missing" : ""}`}
                style={{ background: project.gradient }}
              >
                {!screenshotMissing && (
                  <Image
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 450px"
                    className="project-image"
                    onError={() => setScreenshotMissing(true)}
                  />
                )}
                {screenshotMissing && (
                  <span className="screenshot-fallback">{content.projectFallback}</span>
                )}
              </div>
            </div>
            <div className="project-copy fade" key={`${project.slug}-copy`}>
              <h3>{project.name}</h3>
              <p className="tag">{project.tagline}</p>
              <ul>
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="chips">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="acts">
                <Button href={project.live} variant="primary" small>
                  {content.projectActions.live}
                </Button>
                <Button href={project.github} small>
                  {content.projectActions.github}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
