const resume = "https://docs.google.com/document/d/1O53K6AgyMrb01X0Pc5wThLpfcH0EFHEUyeifXSQBc0k/edit?usp=sharing";

export default function Overlay() {
  return (
    <section id="hero-section" className="hero-editorial">
      <div className="section-shell">
        <div className="hero-topline"><span>Independent portfolio / 2026</span><span>Based in India</span></div>
        <div className="hero-layout">
          <div>
            <p className="hero-intro">Hi, I&apos;m Deepanshu.</p>
            <h1>I turn business problems into <em>measurable outcomes.</em></h1>
            <p className="hero-description">I work across growth, sales and operations, building systems that make businesses easier to run and harder problems easier to solve.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#work-experience">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="text-link" href={resume} target="_blank" rel="noopener noreferrer">View resume <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Areas of work">
            <p className="section-eyebrow">Areas of work</p>
            <ol>
              <li><span>01</span> Founder&apos;s Office</li>
              <li><span>02</span> Go-to-market</li>
              <li><span>03</span> Revenue operations</li>
              <li><span>04</span> Growth & strategy</li>
            </ol>
            <p className="availability"><span aria-hidden="true" /> Open to new opportunities</p>
          </aside>
        </div>
        <div className="hero-bottomline"><span>Strategy / Systems / Execution</span><a href="#impact">Selected outcomes <span aria-hidden="true">↓</span></a></div>
      </div>
    </section>
  );
}
