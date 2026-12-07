import { experience } from "../data/content";
import "./Expertise.css";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="eyebrow">work log</div>
        <h2 className="section-title">
          Experience<span className="idx"></span>
        </h2>

        <div className="timeline">
          {experience.map((job) => (
            <div className={`tl-item ${job.current ? "" : "is-past"}`} key={job.company}>
              <div className="tl-dot"></div>
              <div className="tl-head">
                <span className="tl-company">{job.company}</span>
                <span className="tl-dates">{job.dates}</span>
              </div>
              <div className="tl-role">
                {job.role} <span className="tl-loc">· {job.location}</span>
              </div>
              <ul className="tl-list">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="tl-tags">
                {job.tags.map((tag) => (
                  <span className="tl-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
