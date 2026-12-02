import Navbar from "./components/Navbar";
import Overlay from "./components/Overlay";
import ProjectsSection from "./components/ProjectsSection";
import FlipCardGrid from "./components/FlipCardGrid";
import SkillsSection from "./components/SkillsSection";
import About from "./components/About";
import Footer from "./components/Footer";

const metrics = [
  { value: "₹20L+", label: "Monthly ad spend managed", context: "Meta and Google Ads", href: "#work-experience" },
  { value: "20% to 37%", label: "Lead-to-paid conversion", context: "Yuvrit Ayurveda", href: "#skills-section" },
  { value: "$30K+", label: "Individual B2B revenue", context: "Fresh Prints, eight months", href: "#work-experience" },
  { value: "3h to 15m", label: "Weekly reporting effort", context: "API-fed reporting dashboard", href: "#projects" },
  { value: "40.7%", label: "Reduction in Google Ads CPC", context: "₹22.21 to ₹13.18", href: "#skills-section" },
  { value: "42.4%", label: "Reduction in Meta Ads CPC", context: "₹9.50 to ₹5.47", href: "#skills-section" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Overlay />
        <section id="impact" className="editorial-section impact-section" aria-labelledby="impact-heading">
          <div className="section-shell">
            <div className="section-heading">
              <p className="section-eyebrow">01 / Results</p>
              <h2 id="impact-heading">A record of execution.</h2>
            </div>
            <div className="metrics-index">
              {metrics.map(stat => (
                <a className="metric-item" key={stat.label} href={stat.href}>
                  <span className="metric-value">{stat.value}</span>
                  <span className="metric-label">{stat.label}</span>
                  <span className="metric-context">{stat.context}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <FlipCardGrid />
        <SkillsSection />
        <ProjectsSection />
        <About />
      </main>
      <Footer />
    </>
  );
}
