import { profile } from "../data/content";
import photo from "../assets/pic-head.png";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">
            available for freelance projects
          </div>

          <h1 className="hero-name">
            Med Yessine
            <br />
            <span className="accent">Akaichi</span>
          </h1>

          <div className="hero-role">
            {profile.role}
            <span className="sep">/</span>
            {profile.roleSub}
          </div>

          <p className="hero-desc">{profile.tagline}</p>

          <div className="hero-skills">
            {[
              "React",
              "Node.js",
              "NestJS",
              "Python",
              "TypeScript",
              "Playwright",
              "Docker",
              "Microservices",
              "AWS",
            ].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore my work →
            </a>

            <a href="#services" className="btn btn-ghost">
              Explore my services
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <span className="ping"></span> {profile.remote}
            </span>
            <span>{profile.location}</span>
            <span>{profile.availability}</span>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-card">
            <div className="portrait-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="portrait-img-frame">
              <img
                src={photo}
                alt={`Portrait of ${profile.name}`}
              />
            </div>

            <div className="portrait-caption">
              <span>Software Engineer</span>
              <span className="ok">● available</span>
            </div>
          </div>

          <div className="portrait-tag">
            Focus: <b>Scalable solutions</b>
          </div>
        </div>
      </div>

<div className="wrap">
  <div className="scroll-cue">
    <span className="scroll-arrow">↓</span>
    A little more about what I do
  </div>
</div>
    </section>
  );
}