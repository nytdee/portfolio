"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Experience", href: "#work-experience" },
  { label: "Case studies", href: "#skills-section" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about-section" },
  { label: "Contact", href: "#contact-section" },
  {
    label: "Résumé",
    href: "https://docs.google.com/document/d/1O53K6AgyMrb01X0Pc5wThLpfcH0EFHEUyeifXSQBc0k/edit?usp=sharing",
    external: true,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 72);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className="site-header" data-glass={scrolled || open} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <nav className="section-shell site-nav" aria-label="Main navigation">
        <a href="#hero-section" className="wordmark" onClick={() => setOpen(false)}>
          Deepanshu Pandey<span aria-hidden="true">.</span>
        </a>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen((isOpen) => !isOpen)}>
          {open ? "Close" : "Menu"}
        </button>
        <div className="nav-links" id="navigation-links" data-open={open}>
          {links.map(({ href, label, external }) => (
            <a key={href} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} onClick={() => setOpen(false)}>
              {label}{external && <span aria-hidden="true"> ↗</span>}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
