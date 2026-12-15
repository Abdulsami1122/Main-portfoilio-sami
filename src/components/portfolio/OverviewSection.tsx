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

  const languages = [
    { name: "English", level: "Professional" },
    { name: "Urdu", level: "Native" },
    { name: "Pashto", level: "Native" },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* 1. Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-card/80 backdrop-blur border border-border p-5 xs:p-6 sm:p-10 lg:p-12 shadow-sm">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center lg:items-start">
          {/* Left text */}
          <motion.div
            className="lg:col-span-7 space-y-5 sm:space-y-6 order-2 lg:order-1 text-center lg:text-left lg:pt-4"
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

            <motion.div variants={heroItem}>
              <h1 className="text-4xl xs:text-5xl lg:text-6xl font-black tracking-tight text-foreground leading-[1.05]">
                Abdul{" "}
                <span className="bg-gradient-to-r from-sky-600 via-violet-600 to-rose-500 dark:from-sky-300 dark:via-violet-300 dark:to-rose-300 bg-clip-text text-transparent">
                  Sami
                </span>
              </h1>
              <h2 className="text-lg xs:text-xl sm:text-2xl font-bold text-muted-foreground mt-2">
                {t("hero.role")} (MERN & PERN Stack)
              </h2>
            </motion.div>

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
          </motion.div>

          {/* Right: portrait */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="relative w-full max-w-[240px] xs:max-w-[280px] sm:max-w-[340px] lg:max-w-[380px]">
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
            <div className="hover-lift h-full bg-card border border-border rounded-2xl p-4 sm:p-6 shadow-xs space-y-2">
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        <Reveal className="lg:col-span-8" direction="right">
          <div className="hover-lift h-full bg-card border border-border rounded-3xl p-5 sm:p-8 shadow-xs space-y-4">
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
          <div className="hover-lift h-full bg-card border border-border rounded-3xl p-5 sm:p-8 shadow-xs space-y-5">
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
