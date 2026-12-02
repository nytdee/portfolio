"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    company: "Yuvrit Ayurveda",
    role: "Founder's Office / Growth & Operations",
    dates: "Oct 2025 to Aug 2026",
    color: "#b58b3d",
    bullets: [
      "Managed ₹20L+ in monthly advertising expenditure across Meta and Google Ads, refining targeting, messaging and creative.",
      "Improved lead-to-paid conversion from 20% to 37% through acquisition improvements, OTP qualification and structured sales follow-ups.",
      "Reduced Google Ads CPC from ₹22.21 to ₹13.18 and Meta Ads CPC from ₹9.50 to ₹5.47.",
      "Designed Zoho Bigin CRM fields, lifecycle stages, routing and follow-up workflows for a four-person sales team.",
      "Built an API-fed Meta Ads dashboard, reducing weekly reporting effort from three hours to 15 minutes.",
      "Coordinated residential-society health camps, clinic operations and customer escalations across teams.",
    ],
    metric: "₹20L+ monthly spend · 20% → 37% lead-to-paid conversion",
  },
  {
    company: "Fresh Prints",
    role: "Account Manager",
    dates: "Jan 2025 to Oct 2025",
    color: "#4f91aa",
    bullets: [
      "Generated $30K+ in individual B2B revenue over eight months.",
      "Worked with accounts including Harvard Business School, Columbia University, Amazon and Smirnoff.",
      "Managed outbound prospecting through calls, emails and direct outreach; tracked opportunities in Salesforce.",
      "Owned client requirements, quotations, follow-ups and coordination with delivery stakeholders.",
    ],
    metric: "$30K+ individual B2B revenue · Salesforce",
  },
  {
    company: "Veza",
    role: "Marketing Strategist",
    dates: "Sep 2024 to Dec 2024",
    color: "#b65d86",
    bullets: [
      "Worked across campaign strategy, audience research, brand communication and marketing execution.",
    ],
    metric: "Campaign strategy & execution",
  },
  {
    company: "Ozdec",
    role: "Co-Founder",
    dates: "Jan 2024 to Jun 2024",
    color: "#5d9b55",
    bullets: [
      "Co-founded an early-stage D2C venture, working on market validation, customer discovery and brand positioning.",
      "Ran awareness campaigns and used survey feedback to explore potential customer segments.",
    ],
    metric: "Zero-to-one execution · Customer discovery",
  },
];

export default function FlipCardGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} id="work-experience" className="relative w-full bg-[#f7f7f5] py-24 sm:py-28 md:py-32">
      <div className="section-shell">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <p className="section-eyebrow">Experience</p>
          <h2 className="section-title">Where I&apos;ve done the work.</h2>
          <p className="section-lead">
            My experience spans growth, revenue operations, B2B sales and cross-functional business execution.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="experience-card"
              style={{ "--experience-color": experience.color } as React.CSSProperties}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="experience-role">{experience.role}</p>
                  <h3 className="experience-company">{experience.company}</h3>
                </div>
                <span className="experience-date">{experience.dates}</span>
              </div>

              <ul className="experience-list">
                {experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>

              <div className="experience-metric">
                <span className="experience-dot" />
                {experience.metric}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}