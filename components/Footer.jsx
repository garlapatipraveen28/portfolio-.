"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialIcon } from "@/components/SkillIcons";

export default function Footer() {
  const { profile, navLinks } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-display font-bold text-white">
            {profile.initials}
          </span>
          <div>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {profile.name} · Built with Next.js, Tailwind CSS & Framer Motion
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © {currentYear} {profile.name}. All rights reserved.
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {profile.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.name}
              className="flex h-9 w-9 items-center justify-center rounded-xl glass-card text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
            >
              <SocialIcon name={s.icon} className="w-4 h-4" />
            </a>
          ))}

          <motion.a
            href="#hero"
            aria-label="Back to top"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 hover:bg-indigo-600 dark:hover:bg-cyan-300 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
