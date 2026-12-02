"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="about-section" className="bg-white py-24 sm:py-28 md:py-32">
      <div className="section-shell">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <p className="section-eyebrow">About Me</p>
          <h2 className="section-title">Curious by nature. Commercial by experience. A builder by choice.</h2>
        </motion.header>

        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-16">
          <div className="about-statement">
            <span>01</span>
            <p>Strategy.</p>
            <p>Execution.</p>
            <p>Impact.</p>
          </div>

          <div className="space-y-6 text-base leading-8 text-black/60 sm:text-lg">
            <p>
              I studied civil engineering, but became fascinated by how businesses acquire customers, generate revenue and scale. That curiosity led me to entrepreneurship, marketing, B2B sales and ultimately the Founder’s Office of a healthcare startup.
            </p>
            <p>
              What excites me most is ownership: understanding an ambiguous problem, identifying bottlenecks and building a solution that produces measurable results. I enjoy working across strategy, technology and execution, especially where there is something meaningful to build or improve.
            </p>
            <p>Outside work, I enjoy exploring AI tools, reading about businesses, playing basketball and listening to slow jazz over a good cup of coffee.</p>
            <div className="rounded-2xl border border-black/10 bg-[#fafaf8] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8f6b2f]">Education</p>
              <p className="mt-2 font-semibold text-black">B.Tech in Civil Engineering</p>
              <p className="text-sm">Dr. A.P.J. Abdul Kalam Technical University (AKTU) · 2020 to 2024</p>
            </div>
            <a
              href="https://docs.google.com/document/d/1O53K6AgyMrb01X0Pc5wThLpfcH0EFHEUyeifXSQBc0k/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-black/20 pb-1 text-sm font-medium text-black transition-colors hover:border-[#b58b3d] hover:text-[#8f6b2f]"
            >
              View resume ↗
            </a>
          </div>
        </div>



      </div>
    </section>
  );
}
