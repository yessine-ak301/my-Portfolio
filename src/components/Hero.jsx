import { profile } from "../data/content";
import photo from "../assets/pic-head.png";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">system online</div>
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
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View the work →
            </a>
            <a href={profile.resumeFile} className="btn btn-ghost" download>
              Download resume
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
              <img src={photo} alt={`Portrait of ${profile.name}`} />
            </div>
            <div className="portrait-caption">
              <span>whoami</span>
              <span className="ok">● active</span>
            </div>
          </div>
          <div className="portrait-tag">
            uptime: <b>3+ yrs</b>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="scroll-cue">
          <div className="line"></div> scroll to explore the stack
        </div>
      </div>
    </section>
  );
}
