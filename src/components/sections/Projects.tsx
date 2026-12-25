"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Reveal } from "@/components/ui/Reveal";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/portfolio";
import { EASE_SOFT } from "@/lib/utils";

const filterCounts: Record<ProjectFilter, number> = {
  all: projects.length,
  ecommerce: projects.filter((project) => project.category === "ecommerce").length,
  application: projects.filter((project) => project.category === "application").length,
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      layout
      className={`project-card glass project-${project.layout}`}
      aria-labelledby={`project-${project.slug}-title`}
    >
      <div className="project-media">
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          loading="lazy"
          decoding="async"
          sizes={
            project.layout === "wide"
              ? "(max-width: 1020px) 100vw, 58vw"
              : project.layout === "standard"
                ? "(max-width: 1020px) 100vw, 40vw"
                : "(max-width: 1020px) 100vw, 50vw"
          }
        />
        <span className="project-cat">{project.categoryLabel}</span>
      </div>

      <div className="project-body">
        <span className="project-index" aria-hidden="true">
          {project.index}
        </span>
        <h3 id={`project-${project.slug}-title`} className="project-title">
          {project.title}
        </h3>
        <p className="project-desc">{project.description}</p>

        <ul className="project-tags" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-links">
          {project.live ? (
            <a
              href={project.live.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              aria-label={`${project.live.label}: ${project.title} (opens in a new tab)`}
            >
              <span>{project.live.label}</span>
              <span className="project-link-icon" aria-hidden="true">
                <ArrowUpRight strokeWidth={2.1} />
              </span>
            </a>
          ) : null}

          {project.code ? (
            <a
              href={project.code.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-link${project.live ? " project-link-code" : ""}`}
              aria-label={`${project.code.label}: ${project.title} (opens in a new tab)`}
            >
              {project.live ? null : (
                <span className="project-link-icon" aria-hidden="true">
                  <BrandIcon name="github" />
                </span>
              )}
              <span>{project.code.label}</span>
              {project.live ? <BrandIcon name="github" className="project-code-icon" /> : null}
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const reduceMotion = useReducedMotion();

  const visibleProjects = projects.filter(
    (project) => filter === "all" || project.category === filter,
  );

  const layoutTransition = {
    duration: reduceMotion ? 0 : 0.4,
    ease: EASE_SOFT,
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container-x">
        <Reveal>
          <div className="section-head">
            <span className="kicker glass">
              <FolderOpen aria-hidden="true" strokeWidth={1.8} />
              Projects
            </span>
            <h2 id="projects-title" className="section-title">
              Selected <span className="serif u-mark">work</span>
            </h2>
            <p className="lede">
              Real projects, live and ready to explore — from e-commerce storefronts to
              API-driven web apps.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="projects-toolbar">
            <div className="filter-bar glass" role="group" aria-label="Filter projects by type">
              {projectFilters.map((item) => {
                const isActive = filter === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={isActive}
                    onClick={() => setFilter(item.id)}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="filter-pill"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 480, damping: 38 }
                        }
                      />
                    ) : null}
                    <span className="filter-label">{item.label}</span>
                    <span className="filter-count">
                      {String(filterCounts[item.id]).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <p className="sr-only-text" role="status" aria-live="polite">
          Showing {visibleProjects.length} of {projects.length} projects.
        </p>

        <motion.div layout className="projects-grid" transition={layoutTransition}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                className={`project-slot project-slot-${project.layout}`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : { opacity: 0, scale: 0.97, transition: { duration: 0.2 } }
                }
                transition={layoutTransition}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
