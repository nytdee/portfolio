import Image from "next/image";
import { resumeUrl } from "../portfolio-links";
import SignalReveal from "./SignalReveal";

export default function Overlay() {
  return (
    <section id="hero-section" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Image src="/sequence/frame_00.gif" alt="Deepanshu Pandey outdoors at dusk" fill preload unoptimized />
        <SignalReveal />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-shell">
        <div className="hero-copy">
          <h1 id="hero-title">I went from getting people’s attention to building what happens after they click.</h1>
          <p className="hero-description">My work spans paid acquisition, B2B sales, and the process that connects them.</p>
          <div className="hero-actions">
            <a className="hero-primary" href="#journey">Explore my journey <span className="down-arrow" aria-hidden="true" /></a>
            <a className="hero-secondary" href={resumeUrl} target="_blank" rel="noopener noreferrer">View résumé</a>
          </div>
        </div>
      </div>
    </section>
  );
}
