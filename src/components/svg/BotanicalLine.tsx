"use client";

import { motion } from "framer-motion";

/** Hand-drawn style sprig that draws itself in when scrolled into view. */
export function BotanicalLine({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { pathLength: { duration: 2.2, delay: i * 0.12, ease: "easeInOut" as const }, opacity: { duration: 0.3 } },
    }),
  };
  const leaves = [
    "M100 300c-26-6-42-24-46-44 24 0 40 14 46 44Z",
    "M100 250c26-6 42-24 46-44-24 0-40 14-46 44Z",
    "M100 200c-24-6-38-22-42-40 22 0 36 12 42 40Z",
    "M100 160c24-6 38-22 42-40-22 0-36 12-42 40Z",
    "M100 120c-18-6-28-18-30-32 16 0 26 10 30 32Z",
    "M100 90c18-6 28-18 30-32-16 0-26 10-30 32Z",
  ];
  return (
    <motion.svg
      viewBox="0 0 200 340"
      fill="none"
      stroke="#C6A04A"
      strokeWidth="1.1"
      strokeLinecap="round"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      aria-hidden
    >
      <motion.path d="M100 330C96 240 104 130 100 40" variants={draw} custom={0} />
      {leaves.map((d, i) => (
        <motion.path key={i} d={d} variants={draw} custom={i + 1} />
      ))}
      <motion.circle cx="100" cy="34" r="5" variants={draw} custom={8} />
    </motion.svg>
  );
}
