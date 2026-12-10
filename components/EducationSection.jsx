"use client";

import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  SectionHeading,
  SpotlightCard,
  easeCurve,
} from "@/components/MotionPrimitives";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education & Credentials"
          title="Academic foundation & verified cloud craft."
          description="Grounded in computer science fundamentals and continuously sharpened through industry certifications."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-indigo-500/80 via-cyan-400/70 to-transparent"
          />

          <div className="space-y-8">
            {portfolioData.education.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, x: -16, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: easeCurve,
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] sm:-left-[33px] top-7 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-slate-950 border-2 border-indigo-500 dark:border-cyan-400 shadow-md shadow-indigo-500/30"
                >
                  <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-cyan-400" />
                </span>

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-5 border-b border-slate-200/70 dark:border-slate-800/80">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400 mb-2">
                        {idx === 0 ? (
                          <GraduationCap className="w-4 h-4" />
                        ) : (
                          <Award className="w-4 h-4" />
                        )}
                        <span>{idx === 0 ? "University Degree" : "Certifications"}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {edu.institution}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {edu.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-2">
                      <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1.5 rounded-lg bg-slate-900/5 dark:bg-white/5 text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400" />
                        {edu.period}
                      </span>
                      <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {edu.score}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {edu.highlights.map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-cyan-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
