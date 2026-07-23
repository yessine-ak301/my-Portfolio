import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="wrap">
        <div className="contact-box">
          <div className="eyebrow">get in touch</div>
          <h2 className="contact-title">
            Let's build something
            <br />
            that doesn't fall over.
          </h2>
          <p className="contact-desc">
            Open to new roles and freelance work. The fastest way to reach me is email -
            I usually reply within a day.
          </p>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="contact-link">
              <span className="cl-label">email</span>
              <span className="cl-value">{profile.email}</span>
            </a>
            <a href={`tel:${profile.phoneHref}`} className="contact-link">
              <span className="cl-label">phone</span>
              <span className="cl-value">{profile.phone}</span>
            </a>
            <a
              href={profile.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="cl-label">linkedin</span>
              <span className="cl-value">{profile.linkedin}</span>
            </a>
            <a
              href={profile.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="cl-label">github</span>
              <span className="cl-value">{profile.github}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
