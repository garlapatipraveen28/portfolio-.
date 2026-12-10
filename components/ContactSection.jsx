"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeading, easeCurve } from "@/components/MotionPrimitives";
import { SocialIcon } from "@/components/SkillIcons";

const INITIAL_FORM = {
  name: "",
  email: "",
  topic: "Full-Time Opportunity",
  message: "",
  companyFax: "",
};

export default function ContactSection() {
  const { profile } = portfolioData;
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMsg("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please check your inputs and try again.");
        return;
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setErrorMsg("Network error while sending message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something exceptional together."
          description="Hiring for a Senior Frontend or Full-Stack Engineer? Drop a message and I'll respond within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Quick Connect & Info */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl glass-card p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs font-medium mb-4">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Actively interviewing · Immediate / Short notice
              </div>

              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Prefer email or LinkedIn? Copy my address directly or reach out through any of the channels below.
              </p>

              {/* Copy Email Box */}
              <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl bg-slate-900/[0.04] dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 p-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="truncate font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                    {profile.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-500 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Meta info */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-indigo-500 dark:text-cyan-400 shrink-0" />
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-indigo-500 dark:text-cyan-400 shrink-0" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-indigo-500 dark:text-cyan-400 shrink-0" />
                  <span>Timezone: {profile.timezone}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800/80">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Social Profiles
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {profile.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target={social.url.startsWith("http") ? "_blank" : undefined}
                      rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-500/40 dark:hover:border-cyan-400/40 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      <SocialIcon name={social.icon} className="w-4 h-4 shrink-0" />
                      <span className="truncate">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right column: Functional Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl glass-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: easeCurve }}
                    className="py-12 text-center flex flex-col items-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500 mb-5">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Message Received!
                    </h3>
                    <p className="mt-2 max-w-md text-sm sm:text-base text-slate-600 dark:text-slate-400">
                      Thanks for reaching out. Your note has been logged and I&apos;ll get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="mt-6 px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 text-sm font-semibold hover:bg-indigo-600 dark:hover:bg-cyan-300 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Honeypot anti-spam field */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="companyFax">Company Fax</label>
                      <input
                        id="companyFax"
                        name="companyFax"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.companyFax}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Jane Doe"
                          value={form.name}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition-shadow"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="jane@company.com"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition-shadow"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={form.topic}
                        onChange={handleChange}
                        className="w-full rounded-xl bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition-shadow"
                      >
                        <option value="Full-Time Opportunity">Full-Time Opportunity</option>
                        <option value="Frontend / Full-Stack Advisory">Frontend / Full-Stack Advisory</option>
                        <option value="Open-Source Collaboration">Open-Source Collaboration</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about the role, team, or project timeline..."
                        value={form.message}
                        onChange={handleChange}
                        className="w-full rounded-xl bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 transition-shadow resize-y"
                      />
                    </div>

                    {status === "error" && (
                      <motion.div
                        role="alert"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 px-4 py-3 text-sm text-rose-600 dark:text-rose-400"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Your details remain strictly confidential.
                      </p>

                      <motion.button
                        type="submit"
                        disabled={status === "submitting"}
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-60 disabled:cursor-not-allowed transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
