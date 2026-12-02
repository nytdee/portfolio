"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Work", href: "#work-experience" },
    { label: "Case studies", href: "#skills-section" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about-section" },
    { label: "Contact", href: "#contact-section" },
    {
      label: "Resume",
      href: "https://docs.google.com/document/d/1O53K6AgyMrb01X0Pc5wThLpfcH0EFHEUyeifXSQBc0k/edit?usp=sharing",
      external: true,
    },
  ];

  const textClass = scrolled || menuOpen
    ? "text-black/65 hover:text-black"
    : "text-white/75 hover:text-white";

  return (
    <>
      <motion.nav
        id="main-nav"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled || menuOpen
            ? "border-black/10 bg-white/95 py-4 shadow-sm backdrop-blur-md"
            : "border-white/10 bg-black/20 py-5 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1720px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`text-xl sm:text-2xl font-bold tracking-tight ${scrolled || menuOpen ? "text-black" : "text-white"}`}
          >
            Deepanshu Pandey<span className="text-[#c8a86e]">.</span>
          </a>

          <div className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className={`link-underline text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${textClass}`}
              >
                {link.label}
                {link.external && <span className="ml-1">↗</span>}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="relative flex h-10 w-10 flex-col items-end justify-center gap-1.5 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`h-px w-7 ${scrolled || menuOpen ? "bg-black" : "bg-white"}`}
            />
            <span
              className={`h-px w-5 ${scrolled || menuOpen ? "bg-black" : "bg-white"}`}
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 overflow-y-auto bg-white px-6 pb-8 pt-24 lg:hidden"
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setMenuOpen(false)}
                className="text-3xl font-semibold tracking-tight text-black"
              >
                {link.label}
                {link.external && " ↗"}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
