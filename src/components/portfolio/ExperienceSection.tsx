"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Building, ExternalLink } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import { Reveal } from "./Reveal";

export const ExperienceSection: React.FC = () => {
  const { t } = useLanguage();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const experiences = [
    {
      year: "2026 - PRESENT",
      title: t("exp.4.title"),
      company: "Softemblems",
      type: t("exp.type.saas"),
      description: t("exp.4.desc"),
      tech: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
      link: "https://gathering-hall-1cdj.vercel.app/login",
      current: true,
    },
    {
      year: "2026 - PRESENT",
      title: t("exp.1.title"),
      company: "Independent Enterprise Software",
      type: t("exp.type.fullstack"),
      description: t("exp.1.desc"),
      tech: ["PostgreSQL", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    },
    {
      year: "2025 - 2026",
      title: t("exp.2.title"),
      company: "Gul Traders",
      type: t("exp.type.ecommerce"),
      description: t("exp.2.desc"),
      tech: ["MongoDB", "React.js", "Express.js", "Node.js", "Redux"],
    },
    {
      year: "2025 - 2026",
      title: t("exp.3.title"),
      company: "Wiser Consulting",
      type: t("exp.type.fullstack"),
      description: t("exp.3.desc"),
      tech: ["Next.js", "MongoDB", "React.js", "Node.js", "EmailJS"],
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      <Reveal>
        <div className="pb-4 sm:pb-5 border-b border-border text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Timeline</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {t("exp.title")}
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mt-2 mx-auto sm:mx-0">
            Verified professional experience delivering full-stack solutions, e-commerce platforms, and accounting systems.
          </p>
        </div>
      </Reveal>

      {/* Timeline */}
      <div ref={timelineRef} className="relative pl-7 sm:pl-10">
        {/* Rail + animated progress line */}
        <div aria-hidden className="absolute left-[9px] sm:left-[15px] top-2 bottom-2 w-0.5 bg-border" />
        <motion.div
          aria-hidden
          style={{ scaleY: lineScale }}
          className="absolute left-[9px] sm:left-[15px] top-2 bottom-2 w-0.5 bg-primary origin-top"
        />

        <div className="space-y-4 sm:space-y-5">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Dot */}
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.2 + index * 0.08 }}
                className="absolute -left-7 sm:-left-10 top-6 w-5 h-5 sm:w-[30px] sm:h-[30px] rounded-full bg-card border-4 border-primary shadow-sm"
              />

              <div className="hover-lift bg-card border border-border rounded-2xl p-4 sm:p-6 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/80">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] sm:text-xs font-bold font-mono">
                      {exp.year}
                    </span>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                        <span className="relative flex w-1.5 h-1.5">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                          <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </span>
                        Current
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{exp.type}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                  <div className="md:col-span-4 space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-foreground">{exp.title}</h3>
                    {exp.company && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Building className="w-4 h-4 text-primary shrink-0" />
                        <span className="font-semibold text-foreground">{exp.company}</span>
                      </div>
                    )}
                    {exp.link && (
                      <motion.a
                        whileHover={{ x: 3 }}
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary hover:underline"
                      >
                        View live project
                        <ExternalLink className="w-3.5 h-3.5" />
                      </motion.a>
                    )}
                  </div>

                  <div className="md:col-span-8 space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs text-muted-foreground font-semibold mr-1">Stack:</span>
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-muted text-foreground text-[11px] sm:text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
