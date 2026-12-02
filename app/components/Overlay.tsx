import Image from "next/image";

export default function Overlay() {
  return (
    <section id="hero-section" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Image src="/sequence/frame_00.gif" alt="Deepanshu Pandey" fill preload unoptimized />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-shell">
        <div className="hero-copy">
          <p className="hero-kicker">Growth · Revenue · Operations</p>
          <h1 id="hero-title">
            I don&apos;t advise growth.<br />
            <span>I operate it.</span>
          </h1>
          <p className="hero-description">From first click to closed deal.</p>
          <div className="hero-actions">
            <a className="hero-primary" href="#projects">Explore my work</a>
            <a className="hero-secondary" href="#contact-section">Get in touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}
