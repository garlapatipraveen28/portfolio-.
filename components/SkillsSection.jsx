"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  SectionHeading,
  StaggerContainer,
  StaggerItem,
  easeCurve,
} from "@/components/MotionPrimitives";
import { SkillIcon } from "@/components/SkillIcons";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Modern tools chosen for speed, scale, and developer joy."
          description="Deep mastery across the React and Next.js ecosystem, paired with reliable backend, database, and cloud workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.skills.map((group, gIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.5,
                delay: gIdx * 0.08,
                ease: easeCurve,
              }}
              className="rounded-3xl glass-card p-6 sm:p-7"
            >
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {group.description}
                </p>
              </div>

              <StaggerContainer
                staggerDelay={0.04}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {group.items.map((skill) => (
                  <StaggerItem key={skill.name} y={12}>
                    <motion.div
                      whileHover={{ y: -2, scale: 1.015 }}
                      transition={{ duration: 0.2 }}
                      className="group flex items-center justify-between gap-3 rounded-xl p-3 bg-white/70 dark:bg-slate-900/65 border border-slate-200/75 dark:border-slate-800/80 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 hover:shadow-md hover:shadow-indigo-500/5 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 group-hover:scale-110 transition-transform duration-200">
                          <SkillIcon name={skill.icon} className="w-5 h-5" />
                        </span>
                        <span className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                          {skill.name}
                        </span>
                      </div>

                      <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/5 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                        {skill.level}
                      </span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
