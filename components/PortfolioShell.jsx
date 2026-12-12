"use client";

import { useRef, useState } from "react";
import AmbientBackground from "@/components/AmbientBackground";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";
import AskMeModal from "@/components/AskMeModal";

export default function PortfolioShell() {
  const heroRef = useRef(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [askMeOpen, setAskMeOpen] = useState(false);

  const handleSelectQuestion = (queryText) => {
    setAskMeOpen(false);
    heroRef.current?.answerQuestion(queryText);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-indigo-600 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection
          ref={heroRef}
          onOpenResume={() => setResumeOpen(true)}
          onOpenAskMe={() => setAskMeOpen(true)}
        />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <AskMeModal
        open={askMeOpen}
        onClose={() => setAskMeOpen(false)}
        onSelectQuestion={handleSelectQuestion}
      />
    </div>
  );
}
