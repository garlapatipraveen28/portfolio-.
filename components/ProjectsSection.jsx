"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Sparkles, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading, SpotlightCard, easeCurve } from "@/components/MotionPrimitives";
import { SocialIcon } from "@/components/SkillIcons";

const CATEGORIES = ["All", "Frontend / UI", "AI / ML"];

function ProjectPreviewArtwork({ type, accent }) {
  return (
    <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/70 dark:border-slate-800/80 bg-slate-950/[0.03] dark:bg-slate-950/60 p-4">
      <div
        aria-hidden="true"
        className={`absolute -top-10 -right-10 h-36 w-36 rounded-full bg-gradient-to-br ${accent} opacity-25 blur-2xl`}
      />

      {/* Mini browser/app mockup inside project card */}
      <div className="relative h-full w-full rounded-xl bg-white/85 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-sm p-3 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="h-2 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>

        {type === "telemetry" && (
          <div className="grid grid-cols-3 gap-2 mt-2 flex-1 items-end">
            <div className="col-span-2 h-20 rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2 flex items-end gap-1">
              {[38, 62, 48, 84, 58, 92, 74, 88].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-sm bg-gradient-to-t ${accent} opacity-85`}
                />
              ))}
            </div>
            <div className="h-20 rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2 flex flex-col justify-between">
              <span className="h-2 w-10 rounded bg-emerald-400/60" />
              <span className="h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
              <span className="h-2 w-8 rounded bg-indigo-400/50" />
            </div>
          </div>
        )}

        {type === "designsystem" && (
          <div className="grid grid-cols-2 gap-2 mt-2 flex-1">
            <div className="rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2.5 flex flex-col justify-between">
              <div className="flex items-center gap-1.5">
                <span className={`h-4 w-4 rounded-md bg-gradient-to-br ${accent}`} />
                <span className="h-2 w-12 rounded bg-slate-300 dark:bg-slate-700" />
              </div>
              <div className="space-y-1.5">
                <span className="block h-2 w-full rounded bg-slate-200 dark:bg-slate-700" />
                <span className="block h-2 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
            <div className="rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2.5 flex flex-col justify-between">
              <span className={`h-6 w-full rounded-md bg-gradient-to-r ${accent} opacity-80`} />
              <div className="flex gap-1.5">
                <span className="h-5 flex-1 rounded bg-slate-200 dark:bg-slate-700" />
                <span className="h-5 flex-1 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          </div>
        )}

        {type === "fintech" && (
          <div className="mt-2 flex-1 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between rounded-lg bg-slate-100 dark:bg-slate-800/70 px-3 py-2">
              <span className="h-2.5 w-16 rounded bg-emerald-500/60" />
              <span className="h-2.5 w-10 rounded bg-slate-300 dark:bg-slate-600" />
            </div>
            <div className="grid grid-cols-3 gap-2 flex-1">
              <div className={`rounded-lg bg-gradient-to-br ${accent} opacity-20 border border-emerald-500/30`} />
              <div className="col-span-2 rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2 flex flex-col justify-center gap-1.5">
                <span className="h-2 w-3/4 rounded bg-slate-300 dark:bg-slate-600" />
                <span className="h-2 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            </div>
          </div>
        )}

        {type === "studio" && (
          <div className="mt-2 flex-1 grid grid-cols-12 gap-2">
            <div className={`col-span-5 rounded-lg bg-gradient-to-br ${accent} opacity-85 p-2 flex flex-col justify-end`}>
              <span className="h-2 w-10 rounded bg-white/80" />
            </div>
            <div className="col-span-7 rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2 flex flex-col justify-between">
              <span className="h-2.5 w-14 rounded bg-slate-300 dark:bg-slate-600" />
              <span className="h-8 w-full rounded bg-slate-200/80 dark:bg-slate-700/70" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-mono font-medium tracking-wider uppercase rounded-full glass-card text-indigo-600 dark:text-indigo-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400 animate-pulse" />
              Featured Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-display font-bold tracking-tight leading-[1.15] text-slate-900 dark:text-slate-50">
              Selected products built for real-world scale.
            </h2>
          </div>

          {/* Animated Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl glass-card self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-slate-700/80"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: easeCurve,
                }}
              >
                <SpotlightCard className="h-full flex flex-col">
                  <ProjectPreviewArtwork
                    type={project.previewType}
                    accent={project.accent}
                  />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 mb-1">
                          {project.category}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                        >
                          <SocialIcon name="github" className="w-4 h-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live preview`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {project.tagline}
                    </p>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Impact metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2.5 rounded-xl bg-slate-900/[0.03] dark:bg-slate-950/50 border border-slate-200/70 dark:border-slate-800/80 p-3">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {m.label}
                          </div>
                          <div className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech stack */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-cyan-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
                      >
                        <Layers className="w-4 h-4" />
                        <span>Read Case Study</span>
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: easeCurve }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl glass-card bg-white/95 dark:bg-slate-900/95 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    {activeProject.category} Case Study
                  </span>
                  <h3
                    id="case-study-title"
                    className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-1.5">
                    The Challenge
                  </h4>
                  <p>{activeProject.caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-1.5">
                    Engineering Solution
                  </h4>
                  <p>{activeProject.caseStudy.solution}</p>
                </div>
                <div className="rounded-2xl bg-indigo-500/10 dark:bg-cyan-500/10 border border-indigo-500/20 dark:border-cyan-400/20 p-4">
                  <h4 className="font-display font-bold text-indigo-700 dark:text-cyan-300 mb-1">
                    Measured Impact
                  </h4>
                  <p className="text-slate-700 dark:text-slate-200">
                    {activeProject.caseStudy.impact}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-500"
                  >
                    <SocialIcon name="github" className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-sm font-semibold text-white"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
