import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="wrap">
        <div className="eyebrow">selected builds</div>
        <h2 className="section-title">
          Projects<span className="idx">// academic &amp; capstone work</span>
        </h2>
        <p className="stack-intro">
          A mix of the capstone project from my engineering degree and earlier academic
          work - spanning full-stack apps, AI-assisted features, and DevOps pipelines.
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
