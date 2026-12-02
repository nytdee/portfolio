import About from "./components/About";
import CaseStudies from "./components/CaseStudies";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Overlay from "./components/Overlay";
import PortfolioJourney from "./components/PortfolioJourney";
import ProjectsSection from "./components/ProjectsSection";
import { resumeUrl } from "./portfolio-links";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Overlay />
        <PortfolioJourney />
        <section className="story-close" aria-labelledby="story-close-title">
          <div className="section-shell">
            <h2 id="story-close-title">I build and run the process from first enquiry to sale.</h2>
            <div className="story-close-links">
              <a href="#contact-section">Get in touch</a>
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">View résumé</a>
              <a href="#skills-section">Read the case studies</a>
            </div>
          </div>
        </section>
        <CaseStudies />
        <ProjectsSection />
        <Experience />
        <About />
      </main>
      <Footer />
    </>
  );
}
