import Navbar from "./components/Navbar";
import Overlay from "./components/Overlay";
import ProjectsSection from "./components/ProjectsSection";
import Experience from "./components/Experience";
import CaseStudies from "./components/CaseStudies";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Overlay />
        <Experience />
        <CaseStudies />
        <ProjectsSection />
        <About />
      </main>
      <Footer />
    </>
  );
}
