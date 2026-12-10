"use client";

import { Cpu, Layers, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import {
  Reveal,
  SectionHeading,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";

const pillarIcons = {
  zap: Zap,
  layers: Layers,
  cpu: Cpu,
};

export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Bio */}
          <Reveal className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-9">
            <div className="space-y-5 text-base sm:text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">
              {about.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap gap-2.5">
              {[
                "Clean Architecture",
                "Core Web Vitals",
                "Design Systems",
                "WCAG 2.1 AA",
                "Product Thinking",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-700 dark:bg-cyan-500/10 dark:text-cyan-300 border border-indigo-500/20 dark:border-cyan-400/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Animated Stat Bento Grid */}
          <StaggerContainer className="lg:col-span-5 grid grid-cols-2 gap-4">
            {about.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <SpotlightCard className="p-5 sm:p-6 h-full">
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-gradient">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-display font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {stat.detail}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Engineering Pillars */}
        <StaggerContainer className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {about.pillars.map((pillar) => {
            const Icon = pillarIcons[pillar.icon] || Zap;
            return (
              <StaggerItem key={pillar.title}>
                <SpotlightCard className="p-6 h-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 border border-indigo-500/20 dark:border-cyan-400/20 text-indigo-600 dark:text-cyan-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
