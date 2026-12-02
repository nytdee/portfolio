import Navbar from "./components/Navbar";
import Overlay from "./components/Overlay";
import ProjectsSection from "./components/ProjectsSection";
import FlipCardGrid from "./components/FlipCardGrid";
import SkillsSection from "./components/SkillsSection";
import About from "./components/About";
import Footer from "./components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <main id="home-page" className="relative">
      <Navbar />

      {/* ═══ Hero Section ═══ */}
      <section id="hero-section" className="hero-section relative isolate w-full overflow-hidden">
        <Image
          src="/sequence/frame_00.gif"
          alt=""
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="hero-shade absolute inset-0" />
        <Overlay />
      </section>

      <section id="impact" aria-labelledby="impact-heading" className="bg-white py-20 sm:py-28">
        <div className="section-shell">
          <p className="section-eyebrow text-center">Commercial impact</p>
          <h2 id="impact-heading" className="section-title text-center mb-8">The numbers behind the work.</h2>
          <div className="grid grid-cols-1 gap-4 min-[380px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {[
              { value: "₹20L+", label: "Monthly ad spend managed", href: "#work-experience" },
              { value: "20% → 37%", label: "Lead-to-paid conversion", href: "#skills-section" },
              { value: "$30K+", label: "Individual B2B revenue", href: "#work-experience" },
              { value: "3 hrs → 15 min", label: "Weekly reporting effort", href: "#projects" },
              { value: "−40.7%", label: "Google Ads CPC", href: "#skills-section" },
              { value: "−42.4%", label: "Meta Ads CPC", href: "#skills-section" },
            ].map((stat) => (
              <a key={stat.label} href={stat.href} className="impact-card group">
                <p className="impact-value">{stat.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-black/70">{stat.label} <span aria-hidden="true" className="text-[#8f6b2f]">↗</span></p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <FlipCardGrid />
      <SkillsSection />
      <ProjectsSection />

      {/* ═══ About ═══ */}
      <About />

      {/* ═══ Footer / Contact ═══ */}
      <Footer />
    </main>
  );
}
