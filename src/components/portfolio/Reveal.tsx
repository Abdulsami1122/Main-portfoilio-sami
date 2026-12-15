"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset = (dir: Direction, distance: number) => {
  switch (dir) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  distance?: number;
  duration?: number;
  scale?: boolean;
}

/** Fades + slides its children into view once when scrolled to. */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  direction = "up",
  delay = 0,
  distance = 28,
  duration = 0.6,
  scale = false,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, ...offset(direction, distance), ...(scale ? { scale: 0.96 } : {}) }}
    whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const containerVariants: Variants = {
  hidden: {},
  show: (stagger: number = 0.1) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

/** Container that staggers <StaggerItem> children as they enter the viewport. */
export const Stagger: React.FC<{
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}> = ({ children, className, stagger = 0.1 }) => (
  <motion.div
    className={className}
    variants={containerVariants}
    custom={stagger}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.12 }}
  >
    {children}
  </motion.div>
);

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <motion.div className={className} variants={itemVariants}>
    {children}
  </motion.div>
);
