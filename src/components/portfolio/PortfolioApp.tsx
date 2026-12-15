"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Navbar } from "./Navbar";
import { OverviewSection } from "./OverviewSection";
import { ProjectsCarousel } from "./ProjectsCarousel";
import { SkillsProficiency } from "./SkillsProficiency";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import Footer from "@/app/components/layout/footer";
import { SectionTab } from "./types";

const SECTIONS: SectionTab[] = ["overview", "projects", "skills", "experience", "contact"];

/** Each section gets its own soft background band + accent tone (see globals.css). */
const SECTION_TONE: Record<SectionTab, string> = {
  overview: "tone-sky",
  projects: "tone-violet",
  skills: "tone-emerald",
  experience: "tone-amber",
  contact: "tone-rose",
};

const SectionBand: React.FC<{
  id: SectionTab;
  children: React.ReactNode;
  first?: boolean;
}> = ({ id, children, first }) => (
  <section
    id={`section-${id}`}
    aria-label={id}
    className={`section-band ${SECTION_TONE[id]} relative overflow-hidden scroll-mt-14 ${
      first ? "pt-20 sm:pt-28 pb-14 sm:pb-20" : "py-14 sm:py-20 lg:py-24"
    }`}
  >
    {/* Decorative floating blobs */}
    <div aria-hidden className="band-blob band-blob-a animate-float" />
    <div aria-hidden className="band-blob band-blob-b animate-float-slow" />
    <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">{children}</div>
  </section>
);

export const PortfolioApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SectionTab>("overview");
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });

  const scrollToSection = useCallback((tab: SectionTab) => {
    if (tab === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(`section-${tab}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleSelectTab = (tab: SectionTab) => {
    setActiveTab(tab);
    scrollToSection(tab);
  };

  // Scroll-spy: highlight the section that crosses the middle of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id.replace("section-", "") as SectionTab);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(`section-${s}`);
      if (el) observer.observe(el);
    });

    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 flex flex-col overflow-x-clip">
        {/* Scroll progress bar */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-sky-500 via-violet-500 via-50% to-rose-500"
        />

        <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

        <main className="flex-1 w-full">
          <SectionBand id="overview" first>
            <OverviewSection
              onNavigateToProjects={() => scrollToSection("projects")}
              onNavigateToContact={() => scrollToSection("contact")}
            />
          </SectionBand>
          <SectionBand id="projects">
            <ProjectsCarousel />
          </SectionBand>
          <SectionBand id="skills">
            <SkillsProficiency />
          </SectionBand>
          <SectionBand id="experience">
            <ExperienceSection />
          </SectionBand>
          <SectionBand id="contact">
            <ContactSection />
          </SectionBand>
        </main>

        <Footer />

        {/* Back to top */}
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 20 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scrollToSection("overview")}
              aria-label="Back to top"
              className="fixed bottom-20 right-5 sm:bottom-24 sm:right-8 z-40 p-2.5 sm:p-3 rounded-full bg-background/90 backdrop-blur text-foreground border border-border shadow-lg cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};
