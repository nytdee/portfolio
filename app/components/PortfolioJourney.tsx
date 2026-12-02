"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const chapters = [
  {
    id: "getting-noticed",
    title: "Getting noticed",
    company: "Ambalika and Ozdec",
    text: "I learned to make campaigns at Ambalika. At Ozdec, I started asking what people cared about before deciding what to make.",
    proof: "Three audience segments identified at Ozdec.",
    image: "/journey/attention.webp",
    illustration: "Recreated contact sheet, survey and campaign print",
    link: { href: "#ozdec-research-detail", label: "See the Ozdec case" },
  },
  {
    id: "making-the-sale",
    title: "Making the sale",
    company: "Fresh Prints",
    text: "I took US merchandise orders from first outreach to delivery. That meant finding the right buyer, quoting the job, and making sure it arrived.",
    proof: "$30K+ in individual B2B revenue over eight months.",
    image: "/journey/sales.webp",
    illustration: "Recreated merchandise quote, fabric swatch and production tag",
    link: { href: "#fresh-prints-sales-detail", label: "See the Fresh Prints case" },
  },
  {
    id: "building-the-system",
    title: "Building the system",
    company: "Yuvrit Ayurveda",
    text: "I ran acquisition and helped rebuild what happened after an enquiry came in. The sales team could verify it, assign an owner, and see who needed a follow-up.",
    proof: "Lead-to-paid conversion rose from 20% to 37%.",
    image: "/journey/systems.webp",
    illustration: "Illustration of three steps in a sample clinic enquiry",
    link: { href: "#clinic-acquisition-detail", label: "See the Yuvrit case" },
  },
];

function ChapterImage({ chapter, decorative = false }: { chapter: typeof chapters[number]; decorative?: boolean }) {
  return (
    <>
      <Image
        src={chapter.image}
        alt={decorative ? "" : chapter.illustration}
        fill
        unoptimized
      />
      {chapter.id === "building-the-system" && (
        <div className="enquiry-steps" aria-hidden="true">
          <span>Verified</span>
          <span>Owner assigned</span>
          <span>Follow-up due</span>
        </div>
      )}
    </>
  );
}

export default function PortfolioJourney() {
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const steps = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const media = window.matchMedia("(min-width: 861px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnhanced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enhanced || !steps.current) return;
    const items = Array.from(steps.current.children);
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      const middle = Math.round(window.innerHeight * .51);
      const lowerInset = window.innerHeight - middle - 2;
      observer = new IntersectionObserver((entries) => {
        const step = entries.find((entry) => entry.isIntersecting);
        if (step) setActive(items.indexOf(step.target));
      }, { rootMargin: "-" + middle + "px 0px -" + lowerInset + "px 0px" });
      items.forEach((item) => observer.observe(item));
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      window.removeEventListener("resize", observe);
      observer.disconnect();
    };
  }, [enhanced]);

  return (
    <section id="journey" className="journey-section" data-enhanced={enhanced} aria-labelledby="journey-title">
      <div className="section-shell">
        <h2 className="journey-title" id="journey-title">From attention to sale.</h2>
        <div className="journey-layout">
          {enhanced && (
            <div className="journey-sticky" data-active-chapter={active}>
              <div className="journey-aperture" aria-hidden="true">
                <div className="journey-lens">
                  {chapters.map((chapter, index) => (
                    <div className="journey-shot" data-current={index === active} key={chapter.id}>
                      <ChapterImage chapter={chapter} decorative />
                    </div>
                  ))}
                </div>
                <div className="journey-ticks">
                  {chapters.map((chapter, index) => (
                    <span key={chapter.id} data-current={index === active} />
                  ))}
                </div>
              </div>
              <div className="journey-lens-caption">
                <span>Recreated artifacts</span>
                <span aria-hidden="true">0{active + 1} / 0{chapters.length}</span>
              </div>
            </div>
          )}
          <ol className="journey-steps" ref={steps}>
            {chapters.map((chapter, index) => (
              <li className="journey-step" key={chapter.id} id={chapter.id}>
                <figure className="journey-inline-art">
                  <div className="journey-inline-image"><ChapterImage chapter={chapter} /></div>
                  <figcaption>Recreated artifacts</figcaption>
                </figure>
                <div className="journey-copy">
                  <h3><span aria-hidden="true">0{index + 1}</span>{chapter.title}</h3>
                  <p className="journey-company">{chapter.company}</p>
                  <p className="journey-description">{chapter.text}</p>
                  <p className="journey-proof">{chapter.proof}</p>
                  <a className="journey-case-link" href={chapter.link.href}>{chapter.link.label}</a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
