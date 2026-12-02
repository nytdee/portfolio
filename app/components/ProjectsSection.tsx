"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    title: "Meta Ads Intelligence",
    url: "https://meta-dashboard-mu-drab.vercel.app/",
    image: "/projects/meta-ads-intelligence.png",
    color: "#5b4b7a",
    eyebrow: "Paid Media · Decision Intelligence",
    status: "Live demo",
    description:
      "A dashboard for identifying underperforming campaigns, monitoring budget guardrails and analysing lead sources. The original workflow reduced weekly reporting from three hours to 15 minutes. The public demo uses sample data.",
    metric: "Budget guardrails · Lead-source attribution · Fatigue alerts",
  },
  {
    title: "Executive Pulse",
    url: "https://executive-pulse-phi.vercel.app/",
    image: "/projects/executive-pulse.png",
    color: "#4b5563",
    eyebrow: "Leadership · Operating Layer",
    status: "Prototype",
    description:
      "A leadership dashboard that brings pending decisions, operational risks and blocked initiatives into one place. It helps executives prioritise issues that require their attention.",
    metric: "Attention scoring · Risk tracking · Org pulse",
  },
  {
    title: "Voice of Customer Radar",
    url: "https://voice-of-customer-radar.vercel.app/",
    image: "/projects/voc-radar.png",
    color: "#15803d",
    eyebrow: "Reviews · Voice of Customer",
    status: "Prototype",
    description:
      "An AI-assisted tool that analyses customer reviews, identifies recurring themes and tracks sentiment. It helps teams discover customer pain points and prioritise improvements.",
    metric: "Sentiment analysis · Theme detection · Review discovery",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full bg-[#f7f7f5] py-20 sm:py-24 md:py-28"
    >
      <div className="section-shell">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
        >
          <p className="section-eyebrow">Selected Projects</p>
          <h2 className="section-title">Systems I&apos;ve built.</h2>
          <p className="section-lead">
            AI-assisted systems and prototypes designed to improve decisions about advertising spend, leadership priorities and customer feedback.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="flex flex-col h-full group border border-black/[0.08] bg-white rounded-[22px] overflow-hidden transition-all duration-300 hover:border-black/[0.18] hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f5f5f2]">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="absolute inset-0 w-full h-full object-contain object-center group-hover:scale-[1.025] transition-transform duration-700"
                  width={800}
                  height={450}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.75] text-[10px] font-medium text-white tracking-tighter uppercase">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: project.color }}
                  />
                  {project.status}
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: project.color }}>
                  {project.eyebrow}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-tight text-[#151515]">{project.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#555]">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-wrap items-start justify-between gap-3 border-t border-black/10 pt-5">
                  <span className="min-w-0 text-xs font-medium leading-relaxed text-[#555]" style={{ fontFamily: "var(--font-display)" }}>
                    {project.metric}
                  </span>
                  <span className="shrink-0 text-[#8f6b2f] text-xs font-semibold">
                    Explore ↗
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
