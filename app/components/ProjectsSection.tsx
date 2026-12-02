import Image from "next/image";

const projects = [
  {
    title: "Meta Ads Intelligence",
    url: "https://meta-dashboard-mu-drab.vercel.app/",
    image: "/projects/meta-ads-intelligence.png",
    color: "#5b4b7a",
    eyebrow: "Paid Media · Decision Intelligence",
    status: "Live demo",
    description:
      "A dashboard for identifying underperforming campaigns, monitoring budget guardrails and analysing lead sources. The original workflow reduced weekly reporting from three hours to 15 minutes. The public demo uses sample data.",
    metric: "Budget guardrails · Lead-source attribution · Fatigue alerts",
  },
  {
    title: "Executive Pulse",
    url: "https://executive-pulse-phi.vercel.app/",
    image: "/projects/executive-pulse.png",
    color: "#4b5563",
    eyebrow: "Leadership · Operating Layer",
    status: "Prototype",
    description:
      "A leadership dashboard that brings pending decisions, operational risks and blocked initiatives into one place. It helps executives prioritise issues that require their attention.",
    metric: "Attention scoring · Risk tracking · Org pulse",
  },
  {
    title: "Voice of Customer Radar",
    url: "https://voice-of-customer-radar.vercel.app/",
    image: "/projects/voc-radar.png",
    color: "#15803d",
    eyebrow: "Reviews · Voice of Customer",
    status: "Prototype",
    description:
      "An AI-assisted tool that analyses customer reviews, identifies recurring themes and tracks sentiment. It helps teams discover customer pain points and prioritise improvements.",
    metric: "Sentiment analysis · Theme detection · Review discovery",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="editorial-section projects-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="section-eyebrow">04 / Projects</p>
          <h2>Things I&apos;ve built.</h2>
          <p className="section-description">Personal experiments in applying technology to commercial and operational problems.</p>
        </div>
        <div className="project-index">
          {projects.map((project, index) => (
            <article key={project.title} className="project-entry">
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="project-image" aria-label={"Explore " + project.title}>
                <Image src={project.image} alt={project.title + " interface"} width={800} height={450} sizes="(max-width: 760px) 100vw, 55vw" />
              </a>
              <div className="project-detail">
                <p className="project-meta">0{index + 1} / {project.status}</p>
                <h3><a href={project.url} target="_blank" rel="noopener noreferrer">{project.title}</a></h3>
                <p>{project.description}</p>
                <p className="project-features">{project.metric}</p>
                <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">Explore project <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
