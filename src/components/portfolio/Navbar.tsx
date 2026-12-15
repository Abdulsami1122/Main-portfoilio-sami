"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Share2,
  Layers,
  Home,
  Zap,
  Briefcase,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { LanguageSwitcher } from "@/app/components/ui/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLanguage } from "@/app/context/LanguageContext";
import { SectionTab } from "./types";

interface NavbarProps {
  activeTab: SectionTab;
  onSelectTab: (tab: SectionTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleDownloadCV = () => {
    window.open("/images/resumedownload/Abdul-Sami-SE.pdf", "_blank");
  };

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.share) {
      navigator
        .share({ title: "Abdul Sami — Full-Stack Developer", url: window.location.href })
        .catch(() => {});
    } else if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      alert("Portfolio URL copied to clipboard!");
    }
  };

  const navItems: { id: SectionTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Home", icon: <Home className="w-4 h-4 shrink-0" /> },
    { id: "projects", label: "Projects", icon: <Layers className="w-4 h-4 shrink-0" /> },
    { id: "skills", label: "Skills", icon: <Zap className="w-4 h-4 shrink-0" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4 shrink-0" /> },
    { id: "contact", label: "Contact", icon: <Mail className="w-4 h-4 shrink-0" /> },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-[background-color,box-shadow,border-color] duration-300 select-none ${
          isScrolled
            ? "bg-background/85 border-border shadow-sm"
            : "bg-background/50 border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => onSelectTab("overview")}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0 text-left"
            aria-label="Go to top"
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-border shadow-2xs group-hover:scale-105 transition-transform shrink-0">
              <Image src="/favicon.jpeg" alt="Abdul Sami" fill className="object-cover" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-extrabold text-foreground text-xs sm:text-sm tracking-tight leading-none">
                Abdul Sami
              </span>
              <span className="text-[10px] text-muted-foreground font-medium mt-1 leading-none">
                Full-Stack Developer
              </span>
            </div>
          </button>

          {/* Desktop / tablet navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-muted/60 dark:bg-muted/40 border border-border/80 rounded-full p-1 text-xs">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  title={item.label}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center gap-1.5 px-3 lg:px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 bg-background rounded-full border border-border shadow-2xs"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.icon}</span>
                  <span className="relative z-10 hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={handleDownloadCV}
                className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-lg font-semibold text-xs shadow-xs transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline">{t("resume.download")}</span>
                <span className="lg:hidden">CV</span>
              </button>
              <button
                onClick={handleShare}
                className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground border border-border cursor-pointer"
                title="Share"
                aria-label="Share portfolio"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
              <LanguageSwitcher />
              <ThemeToggle />
            </div>

            <div className="flex md:hidden items-center gap-1.5">
              <LanguageSwitcher />
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 rounded-xl border border-border bg-card hover:bg-muted text-foreground transition-colors cursor-pointer flex items-center justify-center shadow-2xs ml-1"
                aria-label="Open mobile menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[78vw] min-w-[260px] max-w-[320px] bg-background border-l border-border shadow-2xl flex flex-col p-5 md:hidden select-none"
            >
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-border shadow-2xs">
                    <Image src="/favicon.jpeg" alt="Abdul Sami" fill className="object-cover" />
                  </div>
                  <div>
                    <div className="font-extrabold text-sm text-foreground leading-none">Abdul Sami</div>
                    <div className="text-[10px] text-muted-foreground mt-1 leading-none font-medium">
                      Full-Stack Dev
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 py-4 space-y-1.5 overflow-y-auto">
                {navItems.map((item, i) => {
                  const isActive = activeTab === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.3 }}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onSelectTab(item.id);
                      }}
                      className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                      }`}
                    >
                      <span className={isActive ? "text-primary-foreground" : "text-primary"}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-border space-y-3">
                <button
                  onClick={handleShare}
                  className="w-full flex items-center justify-center gap-2 bg-card hover:bg-muted text-foreground border border-border py-2.5 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Portfolio</span>
                </button>
                <button
                  onClick={handleDownloadCV}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground py-2.5 rounded-xl font-bold text-xs shadow-xs transition-transform active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("resume.download")}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
