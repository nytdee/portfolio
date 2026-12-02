const experiences = [
  {
    company: "Yuvrit Ayurveda",
    role: "Founder’s Office · Growth & Operations",
    dates: "Oct 2025 to Jul 2026",
    bullets: [
      "Managed ₹20L+ in monthly Meta and Google Ads spend and worked across acquisition, sales follow-up and clinic operations.",
      "Prepared monthly revenue and demand forecasts, tracked pipeline against targets, and coordinated doctors, vendors, inventory and patient escalations.",
    ],
  },
  {
    company: "Fresh Prints",
    role: "Account Executive / Inside Sales",
    dates: "Jan 2025 to Oct 2025",
    bullets: [
      "Managed US B2B accounts from prospecting and quotes through payment and delivery, including orders for Harvard Business School, Columbia University, Amazon and Smirnoff.",
      "Negotiated pricing within margin and discount limits, tracked opportunities in Salesforce and coordinated order handoffs with vendor managers.",
    ],
  },
  {
    company: "Veza",
    role: "Marketing Strategist",
    dates: "Sep 2024 to Dec 2024",
    bullets: [
      "Managed ₹2L to ₹3L in monthly Meta and Google campaign spend for agency clients.",
      "Aligned paid, social and content campaigns and improved the website journey, contributing to a 15% increase in sales for one client over three months.",
    ],
  },
  {
    company: "Ozdec",
    role: "Co-founder",
    dates: "Jan 2024 to Jun 2024",
    bullets: ["Co-founded an early-stage venture during college and led work on positioning, customer discovery and awareness campaigns."],
  },
  {
    company: "Ambalika",
    role: "Marketing Intern",
    dates: "2020 to 2023",
    bullets: ["Planned social shoots, wrote posts and blog copy, and supported Meta and Google campaigns and on-page and off-page SEO."],
  },
];

export default function Experience() {
  return (
    <section id="work-experience" className="portfolio-section" aria-labelledby="experience-heading">
      <div className="section-shell">
        <h2 id="experience-heading" className="section-title">Experience</h2>
        <div className="experience-grid">
          {experiences.map(({ company, role, dates, bullets }) => (
            <article key={company} className="experience-card">
              <p className="experience-date">{dates}</p>
              <h3>{company}</h3>
              <p className="experience-role">{role}</p>
              <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
