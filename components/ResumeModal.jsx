"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Printer, X, Briefcase, GraduationCap, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { easeCurve } from "@/components/MotionPrimitives";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const { profile, experience, education, skills } = portfolioData;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: easeCurve }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-card bg-white/95 dark:bg-slate-900/95 p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
                >
                  {profile.name}
                </h2>
                <p className="text-sm sm:text-base font-medium text-indigo-600 dark:text-cyan-400">
                  {profile.role}
                </p>
                <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                  {profile.phone} · {profile.email} · {profile.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-xs sm:text-sm font-semibold hover:bg-indigo-600 dark:hover:bg-cyan-300 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Experience summary */}
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-wider font-bold text-slate-900 dark:text-white mb-3">
                  <Briefcase className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                  Work Experience
                </h3>
                <div className="space-y-4">
                  {experience.map((job) => (
                    <div
                      key={job.id}
                      className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-display font-bold text-slate-900 dark:text-white">
                          {job.role} ·{" "}
                          <span className="text-indigo-600 dark:text-cyan-400">
                            {job.company}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {job.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                        {job.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Skills */}
              <div>
                <h3 className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-wider font-bold text-slate-900 dark:text-white mb-3">
                  <Code2 className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                  Core Technical Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.flatMap((g) =>
                    g.items.map((s) => (
                      <span
                        key={s.name}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700"
                      >
                        {s.name}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-wider font-bold text-slate-900 dark:text-white mb-3">
                  <GraduationCap className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                  Education & Certifications
                </h3>
                <div className="space-y-2.5">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 px-4 py-3 text-sm"
                    >
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {edu.degree}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {edu.institution} · {edu.score}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
