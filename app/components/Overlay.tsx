"use client";

import { motion } from "framer-motion";

export default function Overlay() {
  return (
    <div className="hero-copy relative z-10 mx-auto flex w-full flex-col items-start justify-center text-left">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="hero-kicker text-white/80"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Growth · Go-to-market · Revenue operations
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.9 }}
        className="hero-title font-bold"
        style={{ fontFamily: "var(--font-display)" }}
      >
        <span className="text-white/95">I turn business problems</span>
        {" "}
        <span className="text-gradient-accent">into measurable outcomes.</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        I build systems, solve commercial bottlenecks and turn strategy into execution across growth, sales and operations.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="pointer-events-auto mt-9 flex flex-wrap items-start gap-3"
      >
        <a
          href="#work-experience"
          className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-semibold sm:px-7 text-black transition-colors hover:bg-white/80"
        >
          Explore my work
        </a>
        <a
          href="#contact-section"
          className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3.5 text-sm font-semibold sm:px-7 text-white transition-colors hover:border-white/70 hover:text-white"
        >
          Get in touch
        </a>
      </motion.div>
    </div>
  );
}
