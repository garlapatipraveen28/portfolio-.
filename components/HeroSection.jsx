"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText, MapPin, Sparkles, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialIcon } from "@/components/SkillIcons";
import { easeCurve } from "@/components/MotionPrimitives";

export default function HeroSection({ onOpenResume }) {
  const { profile } = portfolioData;

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Intro & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeCurve }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: easeCurve }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white"
            >
              Hi, I&apos;m {profile.name.split(" ")[0]}.{" "}
              <span className="block mt-2 text-gradient">
                Building end-to-end full stack web apps.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: easeCurve }}
              className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl"
            >
              {profile.subheadline}
            </motion.p>

            {/* Location + Role badge row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: easeCurve }}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                {profile.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                {profile.location}
              </span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: easeCurve }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-card font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-100 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <FileText className="w-4 h-4 text-indigo-500 dark:text-cyan-400" />
                <span>Resume Overview</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: easeCurve }}
              className="mt-9 flex items-center gap-3"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-1">
                Connect
              </span>
              {profile.socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass-card text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-500/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <SocialIcon name={social.icon} className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right column: Interactive Glassmorphic Engineering Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: easeCurve }}
            className="lg:col-span-5 relative"
          >
            {/* Glow halo behind card */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-cyan-400/15 to-violet-500/20 blur-2xl"
            />

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: easeCurve }}
              className="relative rounded-3xl glass-card p-6 shadow-2xl shadow-indigo-950/10 dark:shadow-black/50"
            >
              {/* Window chrome header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-indigo-500 dark:text-cyan-400" />
                  engineer.config.js
                </span>
              </div>

              {/* Code snippet block */}
              <div className="mt-4 rounded-2xl bg-slate-950/[0.04] dark:bg-slate-950/70 border border-slate-200/70 dark:border-slate-800/80 p-4 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                <p className="text-slate-500 dark:text-slate-500">{"// Recruiter Quick Snapshot"}</p>
                <p>
                  <span className="text-indigo-600 dark:text-indigo-400">const</span>{" "}
                  <span className="text-slate-800 dark:text-slate-100">engineer</span>{" "}
                  <span className="text-slate-500">=</span> {"{"}
                </p>
                <p className="pl-4">
                  <span className="text-cyan-700 dark:text-cyan-400">frontend</span>:{" "}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;React.js · Redux · Tailwind&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  <span className="text-cyan-700 dark:text-cyan-400">backend</span>:{" "}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;Node.js · Spring Boot · SQL&quot;
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  <span className="text-cyan-700 dark:text-cyan-400">shipping</span>:{" "}
                  <span className="text-amber-600 dark:text-amber-400">true</span>,
                </p>
                <p>{"};"}</p>
              </div>

              {/* Metrics grid */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: "Users Served", val: profile.resumeSummary.experienceYears },
                  { label: "API Speedup", val: profile.resumeSummary.projectsShipped },
                  { label: "Endpoint SLA", val: profile.resumeSummary.lighthouseScore },
                  { label: "Test Coverage", val: profile.resumeSummary.uptime },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl p-3 bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </div>
                    <div className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.val}
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified badge footer */}
              <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-200/70 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  Ready for technical interviews
                </span>
                <span className="font-mono">{profile.timezone}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
