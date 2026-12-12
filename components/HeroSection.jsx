"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MapPin,
  MessageSquare,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialIcon } from "@/components/SkillIcons";
import { easeCurve } from "@/components/MotionPrimitives";
import { answerPortfolioQuestion } from "@/lib/portfolioQA";

const QUICK_TOPICS = [
  { label: "Experience", query: "Tell me about your work experience at GiggleZen" },
  { label: "Tech Stack", query: "What skills and tech stack do you work with?" },
  { label: "Projects", query: "Tell me about your projects" },
  { label: "Education", query: "What is your education and certification?" },
  { label: "Contact", query: "How can I contact or hire you?" },
];

export default function HeroSection({ onOpenResume }) {
  const { profile } = portfolioData;
  const typingTimerRef = useRef(null);

  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [qaOpen, setQaOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [isAnswering, setIsAnswering] = useState(false);
  const [activeAnswer, setActiveAnswer] = useState(null);
  const [displayedText, setDisplayedText] = useState("");

  const stopSpeechAndTyping = () => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsAnswering(false);
  };

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const triggerAvatarAnswer = (queryText) => {
    stopSpeechAndTyping();
    const result = answerPortfolioQuestion(queryText);
    setActiveAnswer(result);
    setDisplayedText("");
    setIsAnswering(true);
    setQaOpen(true);

    // Stream text into the answer card
    const fullText = result.answer;
    let index = 0;
    let speechFinished = !voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window);
    let typingFinished = false;

    const maybeFinish = () => {
      if (typingFinished && speechFinished) {
        setIsAnswering(false);
      }
    };

    typingTimerRef.current = setInterval(() => {
      index += 3;
      if (index >= fullText.length) {
        setDisplayedText(fullText);
        clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
        typingFinished = true;
        maybeFinish();
      } else {
        setDisplayedText(fullText.slice(0, index));
      }
    }, 24);

    // Speak the answer aloud via Web Speech API if voice is enabled
    if (voiceEnabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(fullText);
        utterance.rate = 1.03;
        utterance.pitch = 1.0;
        utterance.onend = () => {
          speechFinished = true;
          maybeFinish();
        };
        utterance.onerror = () => {
          speechFinished = true;
          maybeFinish();
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        speechFinished = true;
      }
    }
  };

  const handleOpenAskMe = () => {
    if (!qaOpen) {
      triggerAvatarAnswer("");
    } else {
      stopSpeechAndTyping();
      setQaOpen(false);
    }
  };

  const handleAskSubmit = (e) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    triggerAvatarAnswer(trimmed);
    setQuestion("");
  };

  const toggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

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

          {/* Right column: Interactive Animated Video Assistant Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: easeCurve }}
            className="lg:col-span-5 relative"
          >
            {/* Dynamic glow halo — intensifies when the video avatar is answering */}
            <div
              aria-hidden="true"
              className={`absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/25 via-cyan-400/20 to-violet-500/25 blur-2xl transition-opacity duration-500 ${
                isAnswering ? "opacity-100 scale-105" : "opacity-75"
              }`}
            />

            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.3, ease: easeCurve }}
              className={`relative rounded-3xl glass-card p-3 sm:p-4 shadow-2xl shadow-indigo-950/10 dark:shadow-black/50 transition-all duration-300 ${
                isAnswering ? "ring-2 ring-cyan-400/70 dark:ring-cyan-400/80" : ""
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 dark:border-slate-800/80 bg-slate-950">
                <motion.div
                  animate={
                    isAnswering
                      ? { scale: [1, 1.025, 1], y: [0, -2, 0] }
                      : { scale: 1, y: 0 }
                  }
                  transition={
                    isAnswering
                      ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                      : { duration: 0.3 }
                  }
                  className="relative w-full aspect-square max-h-[390px]"
                >
                  <Image
                    src="/hero-avatar.jpg"
                    alt={`${profile.name} portrait`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                </motion.div>

                {/* Live Speaking / Answering Badge */}
                <AnimatePresence>
                  {isAnswering && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-cyan-400/40 text-xs font-mono text-cyan-300"
                    >
                      <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                        <span className="w-0.5 h-2 bg-cyan-400 rounded-full animate-pulse" />
                        <span className="w-0.5 h-3 bg-indigo-400 rounded-full animate-bounce" />
                        <span className="w-0.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                      </span>
                      <span>Answering...</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Subtle glass voice control */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleVoice}
                    aria-label={voiceEnabled ? "Mute spoken answers" : "Enable spoken answers"}
                    title={voiceEnabled ? "Voice answers on" : "Voice answers muted"}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/60 text-white backdrop-blur-md border border-white/15 hover:bg-slate-900/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Interactive Ask Me press button directly below the image */}
              <motion.button
                type="button"
                onClick={handleOpenAskMe}
                aria-expanded={qaOpen}
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.96, y: 1 }}
                className="mt-3.5 w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:shadow-inner transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{qaOpen ? "Close Portfolio Assistant" : "Ask Me"}</span>
                <span className="ml-1 px-2 py-0.5 text-[11px] font-mono rounded-full bg-white/20 text-white/95">
                  Interactive Q&amp;A
                </span>
              </motion.button>

              {/* Inline Video-Synced Portfolio Q&A Panel */}
              <AnimatePresence>
                {qaOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.28, ease: easeCurve }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl bg-white/80 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                          <Sparkles className="w-3.5 h-3.5" />
                          {activeAnswer?.topic || "Ask about my portfolio"}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            stopSpeechAndTyping();
                            setQaOpen(false);
                          }}
                          aria-label="Close Q&A panel"
                          className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Animated Video Answer Bubble */}
                      {activeAnswer && (
                        <div className="rounded-xl bg-slate-900/[0.04] dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800 p-3">
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {displayedText}
                            {isAnswering && (
                              <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-cyan-400 animate-pulse" />
                            )}
                          </p>
                          {activeAnswer.highlights?.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {activeAnswer.highlights.map((chip) => (
                                <span
                                  key={chip}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-indigo-500/10 text-indigo-700 dark:bg-cyan-500/10 dark:text-cyan-300 border border-indigo-500/20 dark:border-cyan-400/20"
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Quick Portfolio Topic Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_TOPICS.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => triggerAvatarAnswer(item.query)}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-cyan-400 transition-colors"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>

                      {/* Custom Question Input */}
                      <form onSubmit={handleAskSubmit} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={question}
                          onChange={(e) => setQuestion(e.target.value)}
                          placeholder="Ask about skills, projects, GiggleZen..."
                          aria-label="Ask a question about Praveen's portfolio"
                          className="flex-1 min-w-0 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400"
                        />
                        <motion.button
                          type="submit"
                          whileTap={{ scale: 0.94 }}
                          aria-label="Ask question"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-sm hover:opacity-95"
                        >
                          <Send className="w-4 h-4" />
                        </motion.button>
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Verified badge footer */}
              <div className="mt-3 px-1.5 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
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
