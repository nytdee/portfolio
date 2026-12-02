"use client";

import { useEffect, useState } from "react";
const links = [
  { label: "Experience", href: "#work-experience" },
  { label: "Case studies", href: "#skills-section" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about-section" },
  { label: "Contact", href: "#contact-section" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  return (
    <header className="site-header">
      <nav className="section-shell site-nav" aria-label="Main navigation">
        <a href="#hero-section" className="wordmark" onClick={() => setOpen(false)}>Deepanshu<span> Pandey</span><i>.</i></a>
        <div className="desktop-nav">
          {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "+"}</span></button>
      </nav>
      {open && <nav id="mobile-menu" className="mobile-nav section-shell" aria-label="Mobile navigation">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label} <span aria-hidden="true">↗</span></a>)}
      </nav>}
    </header>
  );
}
