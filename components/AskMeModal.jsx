"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Mail,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { easeCurve } from "@/components/MotionPrimitives";

const TOPIC_QUESTIONS = [
  { label: "About Me", query: "About Me", icon: User },
  { label: "Experience", query: "Experience", icon: Briefcase },
  { label: "Projects", query: "Projects", icon: FolderGit2 },
  { label: "Skills", query: "Skills", icon: Code2 },
  { label: "Education", query: "Education", icon: GraduationCap },
  { label: "Contact", query: "Contact", icon: Mail },
];

export default function AskMeModal({ open, onClose, onSelectQuestion }) {
  const { profile } = portfolioData;
  const [question, setQuestion] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handlePickQuestion = (queryText) => {
    onSelectQuestion(queryText);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    setQuestion("");
    onSelectQuestion(trimmed);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-me-popup-title"
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: easeCurve }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl glass-card bg-white/95 dark:bg-slate-900/95 p-6 sm:p-7 shadow-2xl border border-slate-200/80 dark:border-slate-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3.5">
                <div className="relative h-11 w-11 shrink-0 rounded-full overflow-hidden border-2 border-indigo-500/40">
                  <Image
                    src="/hero-avatar.jpg"
                    alt={profile.name}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Portfolio Assistant</span>
                  </div>
                  <h2
                    id="ask-me-popup-title"
                    className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
                  >
                    Ask {profile.name.split(" ")[0]}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Ask Me popup"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 6 Portfolio Topic Question Buttons */}
            <div className="mt-5">
              <span className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Select a question — {profile.name.split(" ")[0]} will answer
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TOPIC_QUESTIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.label}
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handlePickQuestion(item.query)}
                      className="flex items-center gap-2 px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-slate-50 dark:bg-slate-800/85 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-cyan-400 hover:bg-indigo-500/5 dark:hover:bg-cyan-500/10 transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <Icon className="w-4 h-4 shrink-0 text-indigo-500 dark:text-cyan-400" />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Custom Question Input */}
            <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Or type your own question..."
                aria-label="Ask a custom question about Praveen's portfolio"
                className="flex-1 min-w-0 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.94 }}
                aria-label="Ask question"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-sm hover:opacity-95"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
