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
  return (
    <section id="work-experience" className="editorial-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="section-eyebrow">02 / Experience</p>
          <h2>Where I&apos;ve done the work.</h2>
        </div>
        <div className="experience-index">
          {experiences.map((experience, index) => (
            <article key={experience.company} className="experience-entry">
              <div className="experience-meta">
                <span className="entry-number">0{index + 1}</span>
                <p className="experience-date">{experience.dates}</p>
                <h3>{experience.company}</h3>
                <p className="experience-role">{experience.role}</p>
              </div>
              <div className="experience-detail">
                <ul>{experience.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                <p className="entry-result">{experience.metric}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
