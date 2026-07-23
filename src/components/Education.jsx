import { education, certificates, languages } from "../data/content";

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="eyebrow">background</div>
        <h2 className="section-title">
          Education &amp; certificates<span className="idx">// 2013 — 2024</span>
        </h2>

        <div className="edu-grid">
          <div className="edu-col">
            <h3 className="edu-col-title">Education</h3>

            {education.map((e) => (
              <div className="edu-item" key={e.school}>
                <div className="edu-item-head">
                  <span className="edu-school">{e.school}</span>
                  <span className="edu-dates">{e.dates}</span>
                </div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-loc">{e.location}</div>
              </div>
            ))}
          </div>

          <div className="edu-col">
            <h3 className="edu-col-title">Certificates</h3>
            <ul className="cert-list">
              {certificates.map((c) => (
                <li key={c.org}>
                  <span className="cert-org">{c.org}</span>
                  {c.label && <> - {c.label}</>}
                </li>
              ))}
            </ul>

            <h3 className="edu-col-title" style={{ marginTop: "40px" }}>
              Languages
            </h3>
            <div className="lang-row">
              {languages.map((l) => (
                <div className="lang-item" key={l.name}>
                  <div className="lang-bar">
                    <div className="lang-fill" style={{ width: `${l.percent}%` }}></div>
                  </div>
                  <span>
                    {l.name} <span className="lang-level">{l.level}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
