import { expertise } from "../data/content";

export default function Expertise() {
  return (
    <section id="expertise" className="expertise-section">
      <div className="wrap">
        <div className="eyebrow">what I do</div>

        <h2 className="expertise-title">
          Areas of expertise
        </h2>

        <p className="expertise-desc">
          From building web applications to automating
          complex workflows, here's where I bring the
          most value.
        </p>

        <div className="expertise-grid">
          {expertise.map((item) => (
            <article
              className="expertise-card"
              key={item.number}
            >
              <span className="expertise-number">
                / {item.number}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="expertise-tags">
                {item.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}