"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { content } from "../../data/portfolio";
import Button from "./Button";
import SectionTitle from "./SectionTitle";

type ProjectCategory = "fullStack" | "freelance";

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("fullStack");
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenshotMissing, setScreenshotMissing] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const projects =
    activeCategory === "fullStack"
      ? content.fullStackProjects
      : content.freelanceProjects;
  const project = projects[activeIndex];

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

  const selectCategory = (category: ProjectCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
    setScreenshotMissing(false);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = activeIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (activeIndex + 1) % projects.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (activeIndex - 1 + projects.length) % projects.length;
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
        <div className="project-categories" role="group" aria-label={content.projectCategoryLabel}>
          <button
            className="project-category"
            type="button"
            aria-pressed={activeCategory === "fullStack"}
            onClick={() => selectCategory("fullStack")}
          >
            {content.projectCategories.fullStack}
          </button>
          <button
            className="project-category"
            type="button"
            aria-pressed={activeCategory === "freelance"}
            onClick={() => selectCategory("freelance")}
          >
            {content.projectCategories.freelance}
          </button>
        </div>
        {projects.length > 0 && project ? (
          <div className="show">
            <div
              className="tabs"
              role="tablist"
              aria-label={content.projectTabsLabel}
              ref={tabListRef}
            >
              {projects.map((item, index) => (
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
                {(project.live || project.github) && (
                  <div className="acts">
                    {project.live && (
                      <Button
                        href={project.live}
                        variant="primary"
                        small
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {content.projectActions.live}
                      </Button>
                    )}
                    {project.github && (
                      <Button
                        href={project.github}
                        small
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {content.projectActions.github}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="glass project-empty" role="status">
            {content.freelanceProjectsEmpty}
          </div>
        )}
      </div>
    </section>
  );
}
