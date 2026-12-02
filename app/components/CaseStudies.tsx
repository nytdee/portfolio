const caseStudies = [
  {
    id: "clinic-acquisition",
    company: "Yuvrit Ayurveda",
    title: "Qualifying clinic leads before the first call",
    result: "20% to 37% lead-to-paid conversion",
    problem: "The campaigns generated enquiries, but sales reps had limited context about which clinic a lead wanted or what they needed help with.",
    action: "I tested ad creative and targeting, added OTP verification and clinic-specific questions to the form, and gave sales reps that context before the first follow-up.",
    outcome: "Lead-to-paid conversion rose from 20% to 37%, and customer acquisition cost fell 25% to 30%. Google Ads CPC fell 40.7%, from ₹22.21 to ₹13.18. Meta Ads CPC fell 42.4%, from ₹9.50 to ₹5.47, and Meta click-through rate rose from 0.65% to 1.11%.",
  },
  {
    id: "crm-rollout",
    company: "Yuvrit Ayurveda",
    title: "Giving every clinic lead an owner and a next step",
    result: "Zoho Bigin rollout for four sales reps",
    problem: "Lead follow-ups lived across WhatsApp and spreadsheets. The team had to check multiple places to see who owned a lead and when to call back.",
    action: "I tracked leads in Excel while taking sales calls, then mapped the process into Zoho Bigin. I documented stakeholder use cases, stages and assignment rules, tested routing and duplicates with dummy leads, and trained the four sales reps.",
    outcome: "The four reps moved to a shared pipeline that recorded each lead’s owner, stage and next follow-up. Management could review the pipeline and see where leads were dropping out.",
  },
  {
    id: "ads-reporting",
    company: "Yuvrit Ayurveda",
    title: "Automating the weekly Meta Ads review",
    result: "3 hours to 15 minutes per week",
    problem: "Weekly reviews meant collecting screenshots and comparing campaign results by hand.",
    action: "I used Python and the Meta Marketing API to pull campaign data into a dashboard, added weekly comparisons, and checked the results against Ads Manager.",
    outcome: "Weekly reporting took 15 minutes instead of three hours. The team could compare campaign performance without rebuilding the report each week.",
  },
  {
    id: "fresh-prints-sales",
    company: "Fresh Prints",
    title: "Winning and retaining US merchandise accounts",
    result: "$30K+ in individual B2B revenue",
    problem: "Repeat orders depended on reaching the right buyer before their next event and quoting products that fit their budget and delivery date.",
    action: "I mapped decision-makers, tracked changes in account contacts, and followed up ahead of likely orders. I proposed alternatives where they fit the brief and coordinated quotes, payments and delivery handoffs.",
    outcome: "I closed $30K+ in individual B2B revenue over eight months. Repeat orders accounted for 30% to 40% of orders.",
  },
  {
    id: "health-camps",
    company: "Yuvrit Ayurveda",
    title: "Finding clinic customers through local health camps",
    result: "20+ camps · about 600 leads",
    problem: "Yuvrit needed a way to reach residents near the clinics who might not see or respond to digital campaigns.",
    action: "I coordinated camps with residential societies and worked with doctors, vendors and clinic teams to run them and follow up with interested residents.",
    outcome: "The camps generated about 600 leads and 150 sales across more than 20 events.",
  },
  {
    id: "ozdec-research",
    company: "Ozdec",
    title: "Testing which audiences to pursue first",
    result: "Three potential audience segments",
    problem: "At the idea stage, we needed to understand who was most likely to care and which problems mattered to them.",
    action: "I ran Meta awareness campaigns, collected survey responses about customer concerns and compared those responses with competitor messaging.",
    outcome: "The research identified three potential audience segments and helped shape our early positioning.",
  },
];

export default function CaseStudies() {
  return (
    <section id="skills-section" className="portfolio-section portfolio-section-tonal" aria-labelledby="cases-heading">
      <div className="section-shell">
        <h2 id="cases-heading" className="section-title">Case studies</h2>
        <div id="impact" className="case-list">
          {caseStudies.map(({ id, company, title, result, problem, action, outcome }, index) => (
            <details id={id} className="case-study" key={id} open={index === 0}>
              <summary>
                <span className="case-heading"><span className="case-company">{company}</span><span className="case-title">{title}</span></span>
                <span className="case-result">{result}</span>
                <span className="case-indicator" aria-hidden="true" />
              </summary>
              <dl id={id + "-detail"} className="case-body">
                <div><dt>Problem</dt><dd>{problem}</dd></div>
                <div><dt>What I did</dt><dd>{action}</dd></div>
                <div><dt>Outcome</dt><dd>{outcome}</dd></div>
              </dl>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
