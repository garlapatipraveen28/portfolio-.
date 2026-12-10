"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  SectionHeading,
  SpotlightCard,
  easeCurve,
} from "@/components/MotionPrimitives";

export default function ExperienceSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Impact across high-growth engineering teams."
          description="A track record of shipping fast, maintainable software and elevating user experience metrics in production."
        />

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Static background timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-slate-200 dark:bg-slate-800"
          />

          {/* Scroll-driven animated timeline spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="origin-top absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-indigo-500 via-cyan-400 to-violet-500"
          />

          <div className="space-y-8 sm:space-y-10">
            {portfolioData.experience.map((job, idx) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, x: -16, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: easeCurve,
                }}
                className="relative"
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] sm:-left-[33px] top-7 flex h-5 w-5 items-center justify-center rounded-full bg-white dark:bg-slate-950 border-2 border-indigo-500 dark:border-cyan-400 shadow-md shadow-indigo-500/30"
                >
                  <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-cyan-400" />
                </span>

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 pb-5 border-b border-slate-200/70 dark:border-slate-800/80">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          {job.role}
                        </h3>
                        <span className="px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                          {job.type}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-cyan-400">
                          <Briefcase className="w-4 h-4" />
                          {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-lg bg-slate-900/5 dark:bg-white/5 text-xs font-mono font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400" />
                      {job.period}
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    {job.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {job.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-cyan-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
