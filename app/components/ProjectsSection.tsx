import Image from "next/image";

const projects = [
  {
    title: "Meta Ads Intelligence",
    url: "https://meta-dashboard-mu-drab.vercel.app/",
    image: "/projects/meta-ads-intelligence.png",
    status: "Live demo · sample data",
    description: "This demo uses sample data to compare campaigns week to week. The original reporting workflow went from three hours to 15 minutes.",
  },
  {
    title: "Executive Pulse",
    url: "https://executive-pulse-phi.vercel.app/",
    image: "/projects/executive-pulse.png",
    status: "Prototype",
    description: "A dashboard for leadership teams to see which decisions are pending, what’s blocking work and where risks need attention.",
  },
  {
    title: "Voice of Customer Radar",
    url: "https://voice-of-customer-radar.vercel.app/",
    image: "/projects/voc-radar.png",
    status: "Prototype",
    description: "An AI-assisted review tool that groups recurring customer complaints and tracks sentiment so teams can see what to investigate.",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-heading">
      <div className="section-shell">
        <h2 id="projects-heading" className="section-title">Projects</h2>
        <div className="project-grid">
          {projects.map(({ title, url, image, status, description }) => (
            <article className="project-card" key={title}>
              <div className="project-image">
                <Image src={image} alt="" fill sizes={title === "Meta Ads Intelligence" ? "(max-width: 1400px) 90vw, 1300px" : "(max-width: 740px) 90vw, 44vw"} />
              </div>
              <div className="project-copy">
                <p className="project-status">{status}</p>
                <h3><a href={url} target="_blank" rel="noopener noreferrer">{title} <span aria-hidden="true">↗</span></a></h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
