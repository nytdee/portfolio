const resume = "https://docs.google.com/document/d/1O53K6AgyMrb01X0Pc5wThLpfcH0EFHEUyeifXSQBc0k/edit?usp=sharing";

export default function Footer() {
  return (
    <footer id="contact-section" className="contact-section">
      <div className="section-shell">
        <p className="section-eyebrow">06 / Contact</p>
        <div className="contact-layout">
          <h2>Let&apos;s do good<br /><em>work together.</em></h2>
          <div>
            <p>I&apos;m exploring Founder&apos;s Office, GTM, revenue operations, business operations and strategic growth roles. I&apos;m based in India, open to relocation or remote work, and available to start immediately.</p>
            <a className="contact-email" href="mailto:deepanshup133@gmail.com">deepanshup133@gmail.com <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Deepanshu Pandey</span>
          <div><a href="https://www.linkedin.com/in/nytdee" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={resume} target="_blank" rel="noopener noreferrer">Resume ↗</a><a href="#hero-section">Back to top ↑</a></div>
        </div>
      </div>
    </footer>
  );
}
