"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, animate } from "framer-motion";
import {
  Download,
  ArrowRight,
  Briefcase,
  Users,
  Layers,
  Globe2,
  Mail,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

interface OverviewSectionProps {
  onNavigateToProjects: () => void;
  onNavigateToContact: () => void;
}

/** Counts up from 0 to `to` once scrolled into view. */
const CountUp: React.FC<{ to: number; suffix?: string }> = ({ to, suffix = "" }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

const heroItem = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onNavigateToProjects,
  onNavigateToContact,
}) => {
  const { t } = useLanguage();

  const handleDownloadCV = () => {
    window.open("/images/resumedownload/Abdul-Sami-SE.pdf", "_blank");
  };

  const stats = [
    {
      label: t("about.stats.years"),
      value: 2,
      unit: "+ Years",
      icon: <Briefcase className="w-4 h-4" />,
      desc: "Building production web apps & POS accounting engines.",
    },
    {
      label: t("about.stats.projects"),
      value: 10,
      unit: "+ Projects",
      icon: <Layers className="w-4 h-4" />,
      desc: "Full-stack systems, e-commerce, and enterprise portals.",
    },
    {
      label: t("about.stats.clients"),
      value: 4,
      unit: "+ Clients",
      icon: <Users className="w-4 h-4" />,
      desc: "International clients and businesses served globally.",
    },
  ];

  const specializations = [
    "Double-Entry Accounting POS",
    "E-Commerce Stores",
    "Linux Server Deployments",
    "Next.js 15 Full-Stack",
  ];

  // Official brand marks & colours
  const socials = [
    {
      label: "GitHub",
      href: "https://github.com/Abdulsami1122",
      className: "bg-[#181717] text-white dark:bg-white dark:text-[#181717] shadow-[0_6px_16px_-6px_rgba(24,23,23,0.6)]",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden>
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abdul-sami-304a162b1/",
      className: "bg-[#0A66C2] text-white shadow-[0_6px_16px_-6px_rgba(10,102,194,0.7)]",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
  ];

  const languages = [
    { name: "English", level: "Professional" },
    { name: "Urdu", level: "Native" },
    { name: "Pashto", level: "Native" },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-card/80 backdrop-blur border border-border p-5 sm:p-8 lg:p-10 shadow-sm">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left text */}
          <motion.div
            className="lg:col-span-7 space-y-4 sm:space-y-5 order-2 lg:order-1 text-center lg:text-left"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          >
            <motion.div
              variants={heroItem}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] sm:text-xs font-semibold"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              <span>Full-Stack Developer • Available for New Opportunities</span>
            </motion.div>

            <div>
              {/* Name types in letter by letter from the left */}
              <h1
                aria-label="Abdul Sami"
                className="text-4xl xs:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]"
              >
                {"Abdul Sami".split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className="inline-block"
                    initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {ch === " " ? " " : ch}
                  </motion.span>
                ))}
              </h1>
              <motion.h2
                variants={heroItem}
                className="text-lg xs:text-xl sm:text-2xl font-bold text-muted-foreground mt-2"
              >
                {t("hero.role")} (MERN & PERN Stack)
              </motion.h2>
            </div>

            <motion.p
              variants={heroItem}
              className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {t("hero.desc")}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1"
            >
              <button
                onClick={handleDownloadCV}
                className="group w-full sm:w-auto px-3 sm:px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl sm:rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
                <span className="whitespace-nowrap">{t("resume.download")}</span>
              </button>
              <button
                onClick={onNavigateToProjects}
                className="group w-full sm:w-auto px-3 sm:px-6 py-3 bg-card hover:bg-muted text-foreground border border-border rounded-xl sm:rounded-2xl font-semibold text-xs flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                <span className="whitespace-nowrap">View Projects</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={heroItem}
              className="flex items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="text-xs font-semibold text-muted-foreground mr-1">Find me on</span>
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.className}`}
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: portrait */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="relative w-full max-w-[220px] xs:max-w-[260px] sm:max-w-[300px] lg:max-w-[340px]">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-sky-400/40 via-violet-400/30 to-rose-400/40 blur-2xl animate-float"
              />
              <div className="relative aspect-4/5 w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-card ring-1 ring-border group">
                <Image
                  src="/images/home/banner/Sami-formal.jpeg"
                  alt="Abdul Sami"
                  fill
                  sizes="(max-width: 640px) 280px, 380px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. Stats */}
      <Stagger className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-4">
        {stats.map((s) => (
          <StaggerItem key={s.unit}>
            <div className="hover-lift h-full bg-card border border-border rounded-2xl p-4 sm:p-5 shadow-xs space-y-1.5">
              <div className="flex items-center justify-between text-muted-foreground gap-2">
                <span className="text-[11px] sm:text-xs font-semibold">{s.label}</span>
                <div className="p-2 rounded-xl bg-primary/10 text-primary">{s.icon}</div>
              </div>
              <div className="text-2xl sm:text-4xl font-black text-foreground">
                <CountUp to={s.value} />
                <span className="text-lg sm:text-2xl">{s.unit}</span>
              </div>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* 3. About + languages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <Reveal className="lg:col-span-8" direction="right">
          <div className="hover-lift h-full bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-xs space-y-3">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>{t("about.title")}</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{t("about.desc")}</p>
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="font-semibold text-foreground mr-1 self-center">Specializations:</span>
              {specializations.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-lg bg-primary/10 text-primary font-medium transition-transform hover:scale-105"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-4" direction="left" delay={0.1}>
          <div className="hover-lift h-full bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-3">
                <Globe2 className="w-4 h-4 text-primary" />
                <span>Languages Spoken</span>
              </h4>
              <div className="space-y-2 text-xs">
                {languages.map((l) => (
                  <div
                    key={l.name}
                    className="flex justify-between items-center p-2.5 rounded-xl bg-muted/60"
                  >
                    <span className="font-medium text-foreground">{l.name}</span>
                    <span className="text-primary font-semibold text-[11px]">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-3 border-t border-border">
              <button
                onClick={onNavigateToContact}
                className="w-full py-2.5 px-4 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch with Abdul Sami</span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};
