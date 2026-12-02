"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

const BRAND_COLORS = {
  yuvrit: "#b58b3d",
  freshPrints: "#4f91aa",
  veza: "#b65d86",
  ozdec: "#5d9b55",
  crm: "#c57b32",
  analytics: "#a8794e",
  offline: "#8a6d3b",
};

export interface SkillItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  tools: string[];
  metric: string;
  color: string;
  caseStudyId:
    | "yuvrit-full-funnel"
    | "yuvrit-crm-lead-management"
    | "yuvrit-ads-dashboard"
    | "fresh-prints-account-management"
    | "ozdec-awareness-and-segmentation"
    | "yuvrit-offline-activations";
  caseStudyLabel: string;
}

export const SKILLS_DATA: SkillItem[] = [
  {
    id: "growth-paid-acquisition",
    title: "Growth & Paid Acquisition",
    category: "Acquisition & Funnel Optimization",
    shortDesc: "Refined campaign targeting and messaging, then qualified leads before sending them to WhatsApp and the sales team.",
    tools: ["Meta Ads", "Google Ads", "ICP and audience targeting", "Creative and messaging iteration", "Placement optimization", "WhatsApp lead funnel", "Lead qualification", "Campaign performance analysis"],
    metric: "Google CPC ₹22.21 → ₹13.18 · Meta CPC ₹9.50 → ₹5.47",
    color: BRAND_COLORS.yuvrit,
    caseStudyId: "yuvrit-full-funnel",
    caseStudyLabel: "Yuvrit · Full Funnel",
  },
  {
    id: "crm-lead-management",
    title: "Revenue Operations & CRM",
    category: "Sales Infrastructure",
    shortDesc: "Created a structured lead-management process, starting in Excel and evolving into Zoho Bigin CRM workflows.",
    tools: ["Zoho Bigin CRM", "Lead lifecycle and stage design", "Lead routing and assignment", "Forms and OTP verification", "Lead-status and lost-reason tracking", "Follow-up cadence", "Data capture and workflow configuration", "Runo call tracking coordination"],
    metric: "CRM workflows for 4 sales reps",
    color: BRAND_COLORS.crm,
    caseStudyId: "yuvrit-crm-lead-management",
    caseStudyLabel: "Yuvrit · CRM Process",
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Reporting",
    category: "Performance Visibility",
    shortDesc: "Built a custom API-fed Meta Ads performance dashboard for multi-week comparisons without manual compilation.",
    tools: ["Advanced Excel", "Google Sheets", "GA4", "Custom web dashboards", "Campaign and funnel KPI reporting", "Week-on-week performance comparisons", "Data quality and reporting workflows"],
    metric: "Weekly reporting 3 hours → 15 minutes",
    color: BRAND_COLORS.analytics,
    caseStudyId: "yuvrit-ads-dashboard",
    caseStudyLabel: "Yuvrit · Ads Dashboard",
  },
  {
    id: "b2b-sales-account",
    title: "B2B Sales & Account Management",
    category: "Revenue & Client Execution",
    shortDesc: "Managed B2B opportunities and customer accounts from qualification and follow-up through to delivery.",
    tools: ["Salesforce", "Outbound prospecting", "Lead qualification", "Opportunity prioritisation", "Pipeline management", "Client relationship management", "Requirement discovery", "Stakeholder coordination", "Order and delivery coordination", "Client expectation management"],
    metric: "$30K+ individual B2B revenue",
    color: BRAND_COLORS.freshPrints,
    caseStudyId: "fresh-prints-account-management",
    caseStudyLabel: "Fresh Prints · B2B Revenue",
  },
  {
    id: "brand-positioning-gtm",
    title: "Brand Positioning & Go-to-Market",
    category: "Brand & Customer Discovery",
    shortDesc: "Ran brand-awareness campaigns and survey-based market research to identify potential audience segments.",
    tools: ["Product and service messaging", "Premium positioning", "Creative direction", "Customer discovery", "Competitor research", "Audience segmentation", "Survey-based market research", "Brand-awareness campaigns"],
    metric: "Customer discovery · Market validation",
    color: BRAND_COLORS.ozdec,
    caseStudyId: "ozdec-awareness-and-segmentation",
    caseStudyLabel: "Ozdec · Awareness & Segments",
  },
  {
    id: "offline-crossfunctional",
    title: "Founder’s Office & Business Operations",
    category: "On-ground Marketing & Operations",
    shortDesc: "Coordinated offline acquisition, clinic operations and customer escalations alongside growth and sales initiatives.",
    tools: ["Residential-society activations", "Health-camp coordination", "Offline campaign execution", "Founder and stakeholder coordination", "Cross-functional project follow-through"],
    metric: "Residential-society health camps",
    color: BRAND_COLORS.offline,
    caseStudyId: "yuvrit-offline-activations",
    caseStudyLabel: "Yuvrit · Offline Activations",
  },
];

type CaseStudy = {
  eyebrow: string;
  title: string;
  summary: string;
  problem: string;
  bullets: string[];
  outcomes: { value: string; label: string }[];
};

function getCaseStudy(skill: SkillItem) {
  return CASE_STUDIES[skill.caseStudyId] ?? CASE_STUDIES["yuvrit-full-funnel"];
}

const CASE_STUDIES: Record<string, CaseStudy> = {
  "yuvrit-full-funnel": {
    eyebrow: "Yuvrit Ayurveda · Growth & Paid Acquisition · Oct 2025 to Aug 2026",
    title: "Improving Lead Quality and Lead-to-Sale Conversion",
    summary:
      "Improved the acquisition funnel for a premium clinic service by refining campaign targeting and messaging, then qualifying leads before sending them to WhatsApp and the sales team.",
    problem:
      "Lead volume alone was not producing enough sales. Some people clicked by mistake or had low intent, and sales representatives often lacked context before contacting a lead.",
    bullets: [
      "Refined audience/ICP assumptions, campaign messaging, creatives and placements to better communicate the premium service proposition.",
      "Reviewed campaign and doctor/service alignment as part of acquisition optimization.",
      "Introduced OTP verification and targeted form questions, including preferred clinic and the concern a customer wanted help with.",
      "Used the captured context to help sales representatives prioritise and prepare for follow-up.",
    ],
    outcomes: [
      { value: "−40.7%", label: "Google Ads CPC (₹22.21 → ₹13.18)" },
      { value: "−42.4%", label: "Meta Ads CPC (₹9.50 → ₹5.47)" },
      { value: "20% → 37%", label: "Reported lead-to-paid-sale conversion" },
      { value: "₹20L+", label: "Monthly advertising spend managed" },
    ],
  },
  "yuvrit-crm-lead-management": {
    eyebrow: "Yuvrit Ayurveda · CRM & Lead Management",
    title: "From Ad Hoc Lead Handling to a Structured CRM Process",
    summary:
      "Created a structured lead-management process, starting in Excel and evolving into Zoho Bigin CRM workflows, to improve lead visibility and follow-up consistency.",
    problem:
      "Lead handling was largely manual. The team had limited visibility into where leads were in the lifecycle, why opportunities were lost, or when each lead should be followed up.",
    bullets: [
      "Created an Excel tracker to record lead status, hot/cold classification, contact and follow-up dates.",
      "Developed the process into Zoho Bigin CRM, defining fields, stages, lifecycle logic, forms, lead routing, workflow automation, roles and permissions.",
      "Captured useful context such as clinic preference and reasons for lost leads.",
      "Worked with a four-person sales team; calls were tracked through Runo.",
      "Created requirements and acceptance criteria, performed UAT, documented defects, validated fixes and secured stakeholder sign-off.",
    ],
    outcomes: [
      { value: "Zoho Bigin", label: "Shared lead lifecycle" },
      { value: "4 reps", label: "Sales team on the shared process" },
    ],
  },
  "ozdec-awareness-and-segmentation": {
    eyebrow: "Ozdec · Brand Positioning & Go-to-Market · Jan to Jun 2024",
    title: "Brand Awareness and Audience Discovery",
    summary:
      "Worked on brand-awareness campaigns and survey-based market research to better understand audience concerns and identify potential segments.",
    problem:
      "The team needed stronger awareness and a clearer understanding of different audience needs.",
    bullets: [
      "Ran Meta awareness campaigns.",
      "Used a survey form to collect audience concerns and market-research feedback.",
      "Used the research to explore audience segments and refine positioning.",
    ],
    outcomes: [
      { value: "0 → 1", label: "Early-stage brand and audience research" },
    ],
  },
  "fresh-prints-account-management": {
    eyebrow: "Fresh Prints · B2B Sales & Account Management · Jan to Oct 2025",
    title: "B2B Revenue and Account Execution",
    summary:
      "Managed B2B opportunities and customer accounts from qualification and follow-up through requirements coordination, order execution and client communication.",
    problem:
      "Success required converting opportunities while keeping customer requirements, internal stakeholders and delivery commitments aligned.",
    bullets: [
      "Prospected through calls, emails and direct outreach; managed the pipeline in Salesforce from qualification to closure.",
      "Coordinated customer requirements and order execution across stakeholders.",
      "Kept customers informed about progress and delays and worked to preserve delivery expectations.",
    ],
    outcomes: [
      { value: "$30K+", label: "Individual revenue over eight months" },
      { value: "Salesforce", label: "Opportunity management" },
    ],
  },
  "yuvrit-ads-dashboard": {
    eyebrow: "Yuvrit Ayurveda · Analytics & Reporting",
    title: "Turning Manual Campaign Reviews into a Faster Reporting Workflow",
    summary:
      "Built a custom API-fed Meta Ads performance dashboard so the team could compare multiple weeks and spot underperforming ads without manually compiling screenshots and numbers.",
    problem:
      "Campaign reviews relied on manually writing down or screenshotting weekly results, then comparing figures by hand to determine what was working and what was underperforming.",
    bullets: [
      "Built a reporting dashboard using API-fed Meta Ads data.",
      "Enabled multi-week comparisons across campaigns and made underperforming ads easier to identify.",
      "Iterated on the dashboard based on reporting needs and performance questions.",
    ],
    outcomes: [
      { value: "3 hrs → 15 min", label: "Weekly reporting effort (91.7%)" },
    ],
  },
  "yuvrit-offline-activations": {
    eyebrow: "Yuvrit Ayurveda · Offline Campaigns & Cross-Functional Execution",
    title: "Residential-Society Health Camps and Offline Activations",
    summary:
      "Worked on offline brand-awareness and customer-acquisition activities through residential-society health camps.",
    problem:
      "The clinic needed local, on-ground touchpoints in addition to digital acquisition.",
    bullets: [
      "Supported residential-society health camps and local acquisition activities.",
      "Coordinated this work alongside digital marketing and the broader clinic growth effort.",
    ],
    outcomes: [
      { value: "Offline", label: "Local acquisition channel" },
    ],
  },
};

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeId) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [activeId]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section ref={sectionRef} id="skills-section" className="relative w-full bg-white py-24 sm:py-28 md:py-32">
      <div className="section-shell">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <p className="section-eyebrow">Capabilities & Case Studies</p>
          <h2 className="section-title">How I solve business problems.</h2>
          <p className="section-lead">
            Explore the problems, decisions, actions and outcomes behind my work. Select any capability to open its case study.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7">
          {SKILLS_DATA.map((skill, index) => (
            <motion.button
              key={skill.id}
              type="button"
              onClick={() => setActiveId(skill.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="skill-placard group text-left"
              style={{ "--skill-color": skill.color } as React.CSSProperties}
            >
              <span className="skill-placard-top">
                <span className="skill-category">{skill.category}</span>
                <span className="skill-open">View case study ↗</span>
              </span>
              <span className="skill-name">{skill.title}</span>
              <span className="skill-description">{skill.shortDesc}</span>
              <span className="skill-placard-bottom">
                <span className="skill-tools">
                  {skill.tools.slice(0, 3).map((tool) => (
                    <span key={tool} className="skill-tag">{tool}</span>
                  ))}
                </span>
                <span className="skill-metric">{skill.metric}</span>
              </span>
            </motion.button>
          ))}
        </div>
        <div className="mt-12 rounded-3xl border border-black/10 bg-[#fafaf8] p-6 sm:p-9">
          <h3 className="text-lg font-semibold tracking-tight">Tools and technology</h3>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {[
              { title: "Professional tools", tools: ["Salesforce", "Zoho Bigin", "Meta Ads", "Google Ads", "GA4", "Excel", "Google Sheets", "Runo"] },
              { title: "AI-assisted personal projects", tools: ["Next.js", "React", "TypeScript", "Python", "Meta Graph API", "GitHub", "Vercel"] },
            ].map(group => (
              <div key={group.title}>
                <p className="mb-3 text-sm font-medium text-black/65">{group.title}</p>
                <div className="flex flex-wrap gap-2">
                  {group.tools.map(tool => <span key={tool} className="rounded-full border border-black/10 bg-white px-3 py-2 text-xs text-black/75">{tool}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeId && (
          <CaseStudyModal
            skill={SKILLS_DATA.find((item) => item.id === activeId) ?? SKILLS_DATA[0]}
            onClose={() => setActiveId(null)}
            onSelect={(id) => setActiveId(id)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function CaseStudyModal({ skill, onClose, onSelect }: { skill: SkillItem; onClose: () => void; onSelect: (id: string) => void }) {
  const study = getCaseStudy(skill);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { const previous = document.activeElement as HTMLElement | null; closeRef.current?.focus(); return () => previous?.focus(); }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/45 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <motion.article
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 18 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("button, a[href], [tabindex=\"0\"]"));
          const first = items[0], last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
        }}
        className="case-modal mx-auto my-4 max-w-5xl overflow-hidden sm:my-8"
      >
        <div className="case-modal-bar">
          <div className="flex min-w-0 items-center gap-3">
            <span className="case-dot" style={{ background: skill.color }} />
            <span className="min-w-0 break-words">Case study / {skill.caseStudyLabel}</span>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="case-close" aria-label="Close case study">×</button>
        </div>

        <div className="border-b border-black/10 px-5 py-3 sm:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {SKILLS_DATA.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                aria-pressed={item.id === skill.id}
                className={`case-tab ${item.id === skill.id ? "case-tab-active" : ""}`}
                style={item.id === skill.id ? { borderColor: item.color, color: item.color } : undefined}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 py-7 sm:px-8 sm:py-9 md:px-12 md:py-12">
          <div className="max-w-3xl">
            <p className="case-eyebrow" style={{ color: skill.color }}>{study.eyebrow}</p>
            <h3 id="case-study-title" className="case-title">{study.title}</h3>
            <p className="case-summary">{study.summary}</p>
            <p className="case-summary mt-4 text-black/55"><span className="font-semibold text-black/70">Problem: </span>{study.problem}</p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-[1.25fr_.75fr]">
            <div className="case-panel">
              <p className="case-label">What I did</p>
              <ul className="case-list">
                {study.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
            <div className="case-panel">
              <p className="case-label">Reported outcomes</p>
              <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
                {study.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <p className="case-outcome" style={{ color: skill.color }}>{outcome.value}</p>
                    <p className="case-outcome-label">{outcome.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>


        </div>
      </motion.article>
    </motion.div>
  );
}
