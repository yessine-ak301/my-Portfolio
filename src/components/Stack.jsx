import { stackCards } from "../data/content";

export default function Stack() {
  return (
    <section className="stack-section" id="stack">
      <div className="wrap">
        <div className="eyebrow">architecture</div>
        <h2 className="section-title">
          How the pieces talk to each other
          <span className="idx">// gateway pattern</span>
        </h2>
        <p className="stack-intro">
          This is roughly how I structure real systems in production: a gateway routes
          traffic, services stay small and focused, RabbitMQ carries messages between
          them, and Redis holds anything that needs to be fast.
        </p>

        <div className="arch-diagram">
          <div className="arch-svg-wrap">
            <svg
              viewBox="0 0 900 360"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Diagram showing a client connecting to a gateway, which routes through RabbitMQ to three microservices (Instagram, TikTok, Twitter APIs), each backed by Redis, with AWS ECS and GitLab CI/CD deploying the whole system."
            >
              <line x1="120" y1="180" x2="210" y2="180" className="edge" markerEnd="url(#arrow1)" />
              <text x="125" y="170" className="node-sub">HTTPS</text>

              <rect x="20" y="155" width="100" height="50" rx="6" className="node-box" />
              <text x="70" y="176" textAnchor="middle" className="node-label">Client</text>
              <text x="70" y="192" textAnchor="middle" className="node-sub">React UI</text>

              <rect x="210" y="150" width="130" height="60" rx="6" className="gw-box" />
              <text x="275" y="176" textAnchor="middle" className="node-label gw-label">Gateway</text>
              <text x="275" y="194" textAnchor="middle" className="node-sub">NestJS · auth · routing</text>

              <line x1="340" y1="180" x2="430" y2="180" className="edge" markerEnd="url(#arrow1)" />

              <rect x="430" y="150" width="140" height="60" rx="6" className="node-box" />
              <text x="500" y="173" textAnchor="middle" className="node-label">RabbitMQ</text>
              <text x="500" y="190" textAnchor="middle" className="node-sub">message broker</text>

              <line x1="570" y1="165" x2="660" y2="80" className="edge-dash" markerEnd="url(#arrow2)" />
              <line x1="570" y1="180" x2="660" y2="180" className="edge-dash" markerEnd="url(#arrow2)" />
              <line x1="570" y1="195" x2="660" y2="280" className="edge-dash" markerEnd="url(#arrow2)" />

              <rect x="660" y="55" width="160" height="50" rx="6" className="node-box" />
              <text x="740" y="76" textAnchor="middle" className="node-label">Instagram API</text>
              <text x="740" y="92" textAnchor="middle" className="node-sub">tokens · fingerprint</text>

              <rect x="660" y="155" width="160" height="50" rx="6" className="node-box" />
              <text x="740" y="176" textAnchor="middle" className="node-label">TikTok API</text>
              <text x="740" y="192" textAnchor="middle" className="node-sub">profiles · posts</text>

              <rect x="660" y="255" width="160" height="50" rx="6" className="node-box" />
              <text x="740" y="276" textAnchor="middle" className="node-label">Twitter API</text>
              <text x="740" y="292" textAnchor="middle" className="node-sub">internal endpoints</text>

              <rect
                x="430"
                y="265"
                width="140"
                height="55"
                rx="6"
                className="node-box"
                stroke="#3DDC97"
                strokeWidth="1.2"
                fill="rgba(61,220,151,0.07)"
              />
              <text x="500" y="288" textAnchor="middle" className="node-label" fill="#3DDC97">Redis</text>
              <text x="500" y="305" textAnchor="middle" className="node-sub">cache · tokens · proxies</text>

              <line x1="660" y1="80" x2="580" y2="278" className="edge-dash" />
              <line x1="660" y1="180" x2="580" y2="290" className="edge-dash" />
              <line x1="660" y1="280" x2="580" y2="292" className="edge-dash" />

              <circle r="3.5" className="msg-packet">
                <animateMotion dur="3.2s" repeatCount="indefinite" path="M 340 180 L 570 180" />
              </circle>
              <circle r="3.5" className="msg-packet">
                <animateMotion dur="2.8s" repeatCount="indefinite" path="M 570 180 L 660 80" />
              </circle>
              <circle r="3.5" className="msg-packet">
                <animateMotion dur="3.6s" repeatCount="indefinite" path="M 570 195 L 660 280" />
              </circle>

              <rect x="210" y="20" width="140" height="40" rx="5" fill="none" stroke="#2A3040" strokeWidth="1" strokeDasharray="3 3" />
              <text x="280" y="44" textAnchor="middle" className="node-sub">AWS ECS · Docker</text>
              <line x1="280" y1="60" x2="280" y2="148" stroke="#2A3040" strokeWidth="1" strokeDasharray="3 3" />

              <rect x="430" y="20" width="140" height="40" rx="5" fill="none" stroke="#2A3040" strokeWidth="1" strokeDasharray="3 3" />
              <text x="500" y="44" textAnchor="middle" className="node-sub">GitLab CI/CD</text>
              <line x1="500" y1="60" x2="500" y2="148" stroke="#2A3040" strokeWidth="1" strokeDasharray="3 3" />

              <defs>
                <marker id="arrow1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M2 1L8 5L2 9" fill="none" stroke="#525866" strokeWidth="1.5" />
                </marker>
                <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M2 1L8 5L2 9" fill="none" stroke="#525866" strokeWidth="1.5" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="legend">
            <span><span className="sw" style={{ background: "var(--orange)" }}></span> Gateway / entry point</span>
            <span><span className="sw" style={{ background: "var(--green)" }}></span> Redis cache layer</span>
            <span><span className="sw" style={{ background: "var(--text-mute)" }}></span> Async messages over RabbitMQ</span>
          </div>
        </div>

        <div className="stack-grid">
          {stackCards.map((card) => (
            <div className="stack-card" key={card.title}>
              <div className="sc-head">
                <span className="sc-title">{card.title}</span>
                <span className="sc-status">{card.status}</span>
              </div>
              <div className="sc-items">
                {card.items.map((item, i) => (
                  <span key={i}>
                    {item}
                    {i < card.items.length - 1 && <br />}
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
