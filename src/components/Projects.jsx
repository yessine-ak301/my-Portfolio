import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="wrap">
        <div className="eyebrow">selected work</div>

        <h2 className="projects-title">Featured Projects</h2>

        <p className="projects-intro">
          From developing web applications to automating complex workflows,
          these projects reflect what I enjoy building and how I solve technical
          challenges.
        </p>

        <div className="proj-grid">
          {projects.map((p) => (
            <article
              className={`proj-card ${p.featured ? "proj-card-feat" : ""}`}
              key={p.title}
            >
              <div className="proj-top">
                <span className="proj-tag-pill">{p.tag}</span>
                {p.status && <span className="proj-status">{p.status}</span>}
              </div>
              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-desc">{p.description}</p>
              {p.points && (
                <ul className="proj-points">
                  {p.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              )}
              <div className="proj-stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
