"use client";

import { useEffect, useRef, useState } from "react";
import { resumeUrl } from "../portfolio-links";

const links = [
  { label: "Journey", href: "#journey" },
  { label: "Experience", href: "#work-experience" },
  { label: "Case studies", href: "#skills-section" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact-section" },
  { label: "Résumé", href: resumeUrl, external: true },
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
    <header className="site-header" data-scrolled={scrolled} data-menu-open={open} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#hero-section" className="wordmark" onClick={() => setOpen(false)}>Deepanshu Pandey</a>
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen((isOpen) => !isOpen)}>
          {open ? "Close" : "Menu"}
        </button>
        <div className="nav-links" id="navigation-links" data-open={open}>
          {links.map(({ href, label, external }) => (
            <a key={href} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
