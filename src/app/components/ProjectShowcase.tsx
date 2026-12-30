"use client";

import Image from "next/image";
import { useState } from "react";
import { FiStar } from "react-icons/fi";
import { content, type Project } from "../../data/portfolio";
import Button from "./Button";
import SectionTitle from "./SectionTitle";

type ProjectFilter = "featured" | "all";

const allProjects: readonly Project[] = [
  ...content.fullStackProjects,
  ...content.freelanceProjects,
];
const featuredProjects = allProjects.filter((project) => project.featured);

export default function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("featured");
  const [failedScreenshots, setFailedScreenshots] = useState<string[]>([]);
  const projects = activeFilter === "featured" ? featuredProjects : allProjects;

  return (
    <section id="portfolio">
      <div className="wrap">
        <SectionTitle>{content.sections.portfolio}</SectionTitle>
        <div className="project-filters" role="group" aria-label="Project filters">
          <button
            className="project-filter"
            type="button"
            aria-pressed={activeFilter === "featured"}
            onClick={() => setActiveFilter("featured")}
          >
            {content.projectFilters.featured} ({featuredProjects.length})
          </button>
          <button
            className="project-filter"
            type="button"
            aria-pressed={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
          >
            {content.projectFilters.all} ({allProjects.length})
          </button>
        </div>
        <div className="project-list">
          {projects.map((project) => {
            const screenshotMissing = failedScreenshots.includes(project.slug);

            return (
              <article className="project-card glass" key={project.slug}>
                <div className="project-card-header">
                  {project.featured && (
                    <span className="project-featured">
                      <FiStar aria-hidden="true" />
                      {content.projectFilters.featured}
                    </span>
                  )}
                  <span className="project-subtitle">{project.subtitle}</span>
                </div>
                <div className="project-card-copy">
                  <h3>{project.name}</h3>
                  <p>{project.tagline}</p>
                </div>
                <div className="project-preview" style={{ background: project.gradient }}>
                  {!screenshotMissing ? (
                    <Image
                      src={project.screenshot}
                      alt={project.screenshotAlt}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1120px) 50vw, 540px"
                      className="project-card-image"
                      onError={() =>
                        setFailedScreenshots((failed) =>
                          failed.includes(project.slug) ? failed : [...failed, project.slug],
                        )
                      }
                    />
                  ) : (
                    <span className="project-card-fallback">{project.name}</span>
                  )}
                </div>
                <div className="project-card-footer">
                  <div className="chips" role="group" aria-label={`${project.name} technologies`}>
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
