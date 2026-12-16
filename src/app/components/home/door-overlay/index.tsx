"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

const ROLES = ["Full-Stack Developer", "MERN & PERN Specialist", "SaaS Product Builder", "Next.js Engineer"];
const STACK = ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB"];
const NAME = "Abdul Sami";
const EASE = [0.16, 1, 0.3, 1] as const;

const DoorOverlay = ({ onOpen }: { onOpen: () => void }) => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
    setTimeout(() => setIsVisible(false), 1000);
  };

  // Rotate role titles
  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);

  // Enter key opens the portfolio
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") handleOpen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
    exit: { opacity: 0, scale: 0.97, filter: "blur(6px)", transition: { duration: 0.45, ease: "easeIn" } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  const door = (dir: 1 | -1): Variants => ({
    initial: { x: "0%" },
    exit: { x: `${dir * 100}%`, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 } },
  });

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {!isOpening && (
        <div className="fixed inset-0 z-[10000] overflow-hidden select-none">
          {/* Split doors */}
          <motion.div
            variants={door(-1)}
            initial="initial"
            exit="exit"
            className="absolute left-0 inset-y-0 w-[calc(50%+1px)] bg-[#0b0d12] z-10"
          />
          <motion.div
            variants={door(1)}
            initial="initial"
            exit="exit"
            className="absolute right-0 inset-y-0 w-[calc(50%+1px)] bg-[#0b0d12] z-10"
          />

          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-20 w-full h-full flex flex-col"
          >
            {/* Background: dot grid + soft spotlights */}
            <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_30%,transparent_100%)]" />
              <motion.div
                className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] max-w-[140vw] h-[520px] rounded-full bg-sky-500/15 blur-[120px]"
                animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-48 -right-24 w-[520px] h-[520px] rounded-full bg-violet-600/15 blur-[120px]"
                animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Top bar */}
            <motion.header
              variants={item}
              className="relative z-30 flex items-center justify-between px-5 sm:px-10 pt-5 sm:pt-7"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0b0d12] font-black text-sm flex items-center justify-center">
                  AS
                </div>
                <span className="hidden sm:block text-white/70 text-xs font-medium tracking-wide">
                  Portfolio · 2026
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-[11px] sm:text-xs font-medium">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                Available for work
              </div>
            </motion.header>

            {/* Center */}
            <div className="relative z-30 flex-1 flex flex-col items-center justify-center px-5 text-center">
              {/* Avatar with rotating gradient ring */}
              <motion.div variants={item} className="relative mb-6 sm:mb-7">
                <motion.div
                  aria-hidden
                  className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#a78bfa,#f472b6,#38bdf8)]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-[#0b0d12]">
                  <Image
                    src="/images/home/banner/Sami-formal.jpeg"
                    alt="Abdul Sami"
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </motion.div>

              <motion.p
                variants={item}
                className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.3em] text-white/50 mb-3"
              >
                {t("welcome.title")} {t("welcome.portfolio")}
              </motion.p>

              {/* Name — letters slide in from the left */}
              <h1
                aria-label={NAME}
                className="text-5xl xs:text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white leading-none"
              >
                {NAME.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className="inline-block"
                    initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.55, delay: 0.45 + i * 0.08, ease: EASE }}
                  >
                    {ch === " " ? " " : ch}
                  </motion.span>
                ))}
              </h1>

              {/* Rotating role */}
              <motion.div
                variants={item}
                className="mt-4 sm:mt-5 h-8 sm:h-9 flex items-center justify-center gap-2 text-lg sm:text-2xl font-semibold text-white/60"
              >
                <span>I&apos;m a</span>
                <span className="relative inline-flex overflow-hidden h-full items-center min-w-[11ch] sm:min-w-[13ch] justify-start">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIndex]}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="whitespace-nowrap bg-gradient-to-r from-sky-300 via-violet-300 to-pink-300 bg-clip-text text-transparent"
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.div>

              <motion.p
                variants={item}
                className="mt-4 max-w-md text-sm sm:text-base text-white/50 leading-relaxed"
              >
                Building scalable web apps, POS & accounting systems and SaaS platforms for clients worldwide.
              </motion.p>

              {/* CTA */}
              <motion.div variants={item} className="mt-8 sm:mt-9 flex flex-col items-center gap-3">
                <motion.button
                  onClick={handleOpen}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative inline-flex items-center gap-3 h-13 sm:h-14 pl-7 pr-2 rounded-full bg-white text-[#0b0d12] font-semibold text-sm sm:text-base shadow-[0_0_40px_-8px_rgba(125,211,252,0.6)] cursor-pointer overflow-hidden"
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-sky-200/60 to-transparent" />
                  <span className="relative">{t("welcome.open")}</span>
                  <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0b0d12] text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-45" />
                  </span>
                </motion.button>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-white/35">
                  or press
                  <kbd className="px-1.5 py-0.5 rounded-md border border-white/15 bg-white/5 font-mono text-white/60">
                    Enter ↵
                  </kbd>
                </span>
              </motion.div>
            </div>

            {/* Bottom: tech stack + location */}
            <motion.footer
              variants={item}
              className="relative z-30 px-5 sm:px-10 pb-5 sm:pb-7 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {STACK.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 + i * 0.06, duration: 0.4 }}
                    className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-white/55 text-[10px] sm:text-[11px] font-mono"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-white/40 text-[11px]">
                <MapPin className="w-3.5 h-3.5" />
                Peshawar, Pakistan · Remote worldwide
              </span>
            </motion.footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DoorOverlay;
