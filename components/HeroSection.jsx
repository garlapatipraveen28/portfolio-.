"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MapPin,
  MessageSquare,
  Sparkles,
  Square,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SocialIcon } from "@/components/SkillIcons";
import { easeCurve } from "@/components/MotionPrimitives";
import { answerPortfolioQuestion } from "@/lib/portfolioQA";

function pickPreferredVoice(voices) {
  if (!voices || voices.length === 0) return null;
  const priorities = [
    (v) => /prabhat|ravi|neerja/i.test(v.name) && /en/i.test(v.lang),
    (v) => /microsoft.*(mark|david|guy|andrew)/i.test(v.name),
    (v) => /google.*english/i.test(v.name),
    (v) => /^en[-_](in|us|gb)/i.test(v.lang),
    (v) => /^en/i.test(v.lang),
  ];
  for (const match of priorities) {
    const found = voices.find(match);
    if (found) return found;
  }
  return voices[0];
}

const HeroSection = forwardRef(function HeroSection({ onOpenResume, onOpenAskMe }, ref) {
  const { profile } = portfolioData;
  const fallbackTimerRef = useRef(null);
  const speakDelayRef = useRef(null);
  const lipIntervalRef = useRef(null);
  const aboutVideoRef = useRef(null);
  const voicesRef = useRef([]);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [lipOpen, setLipOpen] = useState(0);
  const [activeTopic, setActiveTopic] = useState("");

  const stopSpeaking = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (speakDelayRef.current) {
      clearTimeout(speakDelayRef.current);
      speakDelayRef.current = null;
    }
    if (lipIntervalRef.current) {
      clearInterval(lipIntervalRef.current);
      lipIntervalRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
    const videoEl = aboutVideoRef.current;
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
    setIsPlayingVideo(false);
    setIsSpeaking(false);
    setLipOpen(0);
    setActiveTopic("");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      stopSpeaking();
    };
  }, [stopSpeaking]);

  useImperativeHandle(
    ref,
    () => ({
      answerQuestion(queryText) {
        const hadActiveSpeech =
          typeof window !== "undefined" &&
          "speechSynthesis" in window &&
          (window.speechSynthesis.speaking || window.speechSynthesis.pending);

        stopSpeaking();

        const result = answerPortfolioQuestion(queryText);
        const fullText = result.answer;

        setActiveTopic(result.topic);
        setIsSpeaking(true);

        // If the visitor asks "About Me", play the dedicated about_me.mp4 video
        if (result.videoUrl) {
          setIsPlayingVideo(true);
          const videoEl = aboutVideoRef.current;
          if (videoEl) {
            videoEl.currentTime = 0;
            videoEl.muted = false;
            const playPromise = videoEl.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {
                videoEl.muted = true;
                videoEl.play().catch(() => {});
              });
            }
          }
          return;
        }

        // Natural human syllable lip-sync cadence (lips only, zero avatar shake)
        const lipPattern = [0.95, 0.35, 0.85, 0.15, 1.0, 0.45, 0.75, 0.0, 0.9, 0.3];
        let step = 0;
        setLipOpen(0.9);
        lipIntervalRef.current = setInterval(() => {
          step = (step + 1) % lipPattern.length;
          setLipOpen(lipPattern[step]);
        }, 125);

        const startSpeech = () => {
          if (typeof window === "undefined" || !("speechSynthesis" in window)) {
            fallbackTimerRef.current = setTimeout(() => {
              stopSpeaking();
            }, 6000);
            return;
          }

          try {
            const synth = window.speechSynthesis;
            const voices = voicesRef.current.length ? voicesRef.current : synth.getVoices();
            const chosenVoice = pickPreferredVoice(voices);

            const sentences = fullText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [fullText];
            let completed = 0;

            sentences.forEach((sentence) => {
              const utterance = new SpeechSynthesisUtterance(sentence.trim());
              if (chosenVoice) utterance.voice = chosenVoice;
              utterance.lang = chosenVoice?.lang || "en-US";
              utterance.rate = 1.0;
              utterance.pitch = 1.0;
              utterance.volume = 1.0;

              utterance.onboundary = () => {
                setLipOpen(1.0);
              };
              utterance.onend = () => {
                completed += 1;
                if (completed >= sentences.length) {
                  stopSpeaking();
                }
              };
              utterance.onerror = () => {
                completed += 1;
                if (completed >= sentences.length) {
                  stopSpeaking();
                }
              };

              synth.speak(utterance);
            });

            if (synth.paused) synth.resume();

            const estimatedMs = Math.max(4500, fullText.length * 68);
            fallbackTimerRef.current = setTimeout(() => {
              stopSpeaking();
            }, estimatedMs);
          } catch {
            fallbackTimerRef.current = setTimeout(() => {
              stopSpeaking();
            }, 5000);
          }
        };

        if (hadActiveSpeech) {
          speakDelayRef.current = setTimeout(startSpeech, 60);
        } else {
          startSpeech();
        }
      },
    }),
    [stopSpeaking]
  );

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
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

          {/* Right column: Lip-Sync Speaking Portrait Avatar Card + Ask Me Trigger */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: easeCurve }}
            className="lg:col-span-5 relative lg:-mt-4 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[336px]">
              <div
                aria-hidden="true"
                className={`absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/25 via-cyan-400/20 to-violet-500/25 blur-2xl transition-opacity duration-500 ${
                  isSpeaking ? "opacity-100" : "opacity-75"
                }`}
              />

              <div
                className={`relative rounded-3xl glass-card p-4 shadow-2xl shadow-indigo-950/10 dark:shadow-black/50 transition-all duration-300 ${
                  isSpeaking ? "ring-2 ring-cyan-400/80 shadow-cyan-500/20" : ""
                }`}
              >
                {/* Circular Portrait Frame (zero shake — only aligned lips animate) */}
                <div className="flex flex-col items-center">
                  <div
                    className={`relative rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-cyan-400 to-violet-500 transition-shadow duration-300 ${
                      isSpeaking
                        ? "shadow-xl shadow-cyan-500/40"
                        : "shadow-lg shadow-indigo-500/20"
                    }`}
                  >
                    <div className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full overflow-hidden bg-slate-950 ring-4 ring-white/80 dark:ring-slate-900">
                      <Image
                        src="/hero-avatar.jpg"
                        alt={`${profile.name} portrait`}
                        fill
                        priority
                        sizes="208px"
                        className="object-cover object-[50%_18%] select-none"
                      />
                      <Image
                        src="/hero-avatar-speaking.jpg"
                        alt=""
                        aria-hidden="true"
                        fill
                        priority
                        sizes="208px"
                        style={{ opacity: isSpeaking && !isPlayingVideo ? lipOpen : 0 }}
                        className="object-cover object-[50%_18%] select-none transition-opacity duration-75"
                      />
                      <video
                        ref={aboutVideoRef}
                        src="/about_me.mp4"
                        playsInline
                        preload="auto"
                        onEnded={stopSpeaking}
                        aria-label="About Praveen Garlapati video"
                        className={`absolute inset-0 w-full h-full object-cover object-[50%_18%] transition-opacity duration-200 ${
                          isPlayingVideo ? "opacity-100" : "opacity-0 pointer-events-none"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Live Speaking Equalizer + Stop button cleanly below the circle */}
                  <AnimatePresence>
                    {isSpeaking && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="mt-3 flex items-center justify-center gap-2 flex-wrap"
                      >
                        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-400/50 text-[11px] font-mono text-cyan-300 shadow-lg">
                          <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                            {[0, 0.15, 0.3, 0.1, 0.25].map((delay, i) => (
                              <motion.span
                                key={i}
                                animate={{ height: ["4px", "12px", "5px", "10px", "4px"] }}
                                transition={{
                                  duration: 0.65,
                                  repeat: Infinity,
                                  delay,
                                  ease: "easeInOut",
                                }}
                                className="w-0.5 rounded-full bg-cyan-400"
                              />
                            ))}
                          </span>
                          <span>Speaking · {activeTopic}</span>
                        </span>

                        <button
                          type="button"
                          onClick={stopSpeaking}
                          aria-label="Stop speaking"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white border border-slate-700 text-[11px] font-mono hover:bg-rose-600 transition-colors"
                        >
                          <Square className="w-2.5 h-2.5 fill-current" />
                          <span>Stop</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Interactive Ask Me press button directly below the image */}
                <motion.button
                  type="button"
                  onClick={onOpenAskMe}
                  whileHover={{ scale: 1.015, y: -1 }}
                  whileTap={{ scale: 0.96, y: 1 }}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:shadow-inner transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ask Me</span>
                  <span className="ml-1 px-2 py-0.5 text-[10px] font-mono rounded-full bg-white/20 text-white/95">
                    Q&amp;A
                  </span>
                </motion.button>

                {/* Verified badge footer */}
                <div className="mt-2.5 px-1 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Ready for interviews
                  </span>
                  <span className="font-mono">{profile.timezone}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;
