import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { useBodyScrollLock, useEscapeKey } from '../hooks/usePortfolioHooks';
import { DealerPulsePreview } from './DealerPulsePreview';
import { GitHubIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useBodyScrollLock(Boolean(activeProject));
  useEscapeKey(Boolean(activeProject), () => setActiveProject(null));

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const renderVisual = (project: ProjectItem) => {
    if (project.imageUrl) {
      return (
        <div
          className="h-full w-full overflow-hidden"
          style={{ backgroundColor: project.imageBg || '#0f172a' }}
        >
          <img
            src={project.imageUrl}
            alt={project.imageAlt || project.title}
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
              project.imageFit === 'contain'
                ? 'object-contain p-3'
                : 'object-cover object-top'
            }`}
            loading="lazy"
          />
        </div>
      );
    }

    if (project.previewKind === 'dealerpulse') {
      return <DealerPulsePreview />;
    }

    return (
      <div className="flex h-full w-full items-center justify-center bg-surface-muted text-ink-muted">
        <Layers className="h-8 w-8" />
      </div>
    );
  };

  return (
    <section id="projects" className="border-t border-line py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Featured projects"
            description="Production-minded platforms spanning agentic sales analytics, semantic RAG retrieval, and MERN full-stack advisory."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2 md:mb-12"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-accent bg-accent text-white dark:text-slate-950'
                      : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="card-surface card-surface-interactive group flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Visual preview */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-line text-left focus-visible:outline-offset-[-2px]"
                >
                  {renderVisual(project)}
                </button>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                        {project.subtitle}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-ink">
                        {project.title}
                      </h3>
                    </div>
                    {project.featured && (
                      <span className="shrink-0 rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-accent">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Verified Metrics Row */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.metrics.map((m) => (
                      <span
                        key={m.label}
                        className="inline-flex items-baseline gap-1.5 rounded-lg bg-metric-soft px-2.5 py-1 text-xs"
                      >
                        <span className="font-mono font-bold text-metric">{m.value}</span>
                        <span className="text-ink-secondary">{m.label}</span>
                      </span>
                    ))}
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  {/* Tech stack preview */}
                  <div className="mb-5 mt-5 flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="rounded-md border border-line bg-surface-muted/70 px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Footer action */}
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} source code on GitHub`}
                          className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
                        >
                          <GitHubIcon className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live demo`}
                          className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                    {activeProject.subtitle}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-0.5 text-2xl font-bold text-ink"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal body */}
              <div className="overflow-y-auto">
                <div className="aspect-[16/9] w-full border-b border-line">
                  {renderVisual(activeProject)}
                </div>

                <div className="space-y-6 p-5 sm:p-6">
                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                    {activeProject.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-line bg-metric-soft px-4 py-3 sm:min-w-[160px]"
                      >
                        <p className="font-mono text-2xl font-bold text-metric">
                          {metric.value}
                        </p>
                        <p className="text-xs font-medium text-ink-secondary">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Overview */}
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Overview
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                      {activeProject.summary}
                    </p>
                  </div>

                  {/* Engineering Highlights */}
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Key Engineering Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {activeProject.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Tech Stack
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal footer */}
              <div className="flex items-center justify-end gap-2.5 border-t border-line bg-surface-muted/40 px-5 py-3.5 sm:px-6">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="cursor-pointer rounded-lg bg-ink px-4 py-2 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
