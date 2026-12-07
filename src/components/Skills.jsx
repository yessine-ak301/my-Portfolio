import { useState } from "react";

import {
  Terminal,
  Monitor,
  Server,
  Bot,
  Database,
  Cloud,
  Code2,
  ChevronRight,
  Globe,
  DatabaseZap,
  Workflow,
  Plug,
  Network,
  Braces,
  Drama,
} from "lucide-react";

import { skills } from "../data/content";
import "./Skills.css";
import "devicon/devicon.min.css";

const icons = {
  terminal: Terminal,
  monitor: Monitor,
  server: Server,
  bot: Bot,
  database: Database,
  cloud: Cloud,
};

const techLogos = {
  // Programming languages
  JavaScript: "javascript-plain",
  TypeScript: "typescript-plain",
  Python: "python-plain",
  Java: "java-plain",
  PHP: "php-plain",
  SQL: "azuresqldatabase-plain",

  // Frontend
  React: "react-original",
  Angular: "angularjs-plain",
  Redux: "redux-original",
  HTML5: "html5-plain",
  CSS3: "css3-plain",
  Bootstrap: "bootstrap-plain",

  // Backend
  "Node.js": "nodejs-plain",
  NestJS: "nestjs-original",
  "Express.js": "express-original",
  "Spring Boot": "spring-original",

  // Automation
  Playwright: "playwright-plain",

  // Databases & Messaging
  MongoDB: "mongodb-plain",
  MySQL: "mysql-original",
  Redis: "redis-plain",
  RabbitMQ: "rabbitmq-original",

  // Cloud & DevOps
  "AWS ECS": "amazonwebservices-plain-wordmark",
  Docker: "docker-plain",
  "GitLab CI/CD": "gitlab-plain",
  Jenkins: "jenkins-plain",
  Linux: "linux-plain",
  SonarQube: "sonarqube-original",
  Grafana: "grafana-plain",
  Git: "git-plain",
};

const customIcons = {
  "Browser Automation": Globe,
  "Data Extraction": DatabaseZap,
  "Data Processing": Workflow,
  "API Integration": Plug,
  "REST APIs": Braces,
  Microservices: Network,
  Playwright: Drama,
};

export default function Skills() {
  const [active, setActive] = useState(0);
  const selected = skills[active];

  return (
    <section id="skills" className="skills-section">
      <div className="wrap">
        <div className="eyebrow">under the hood</div>

        <h2 className="skills-title">My tech stack</h2>

        <p className="skills-desc">
          A closer look at the technologies behind my work.
        </p>

        <div className="stack-window">
          <div className="stack-topbar">
            <div className="stack-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span>tech-stack.ts</span>

            <Code2 size={17} />
          </div>

          <div className="stack-body">
            <aside className="stack-sidebar">
              <div className="stack-sidebar-label">EXPLORER</div>

              {skills.map((group, index) => {
                const Icon = icons[group.icon];

                return (
                  <button
                    key={group.title}
                    type="button"
                    className={`stack-tab ${active === index ? "active" : ""}`}
                    aria-pressed={active === index}
                    onClick={() => setActive(index)}
                  >
                    <Icon size={18} />

                    <span>{group.title}</span>

                    <ChevronRight size={14} className="stack-chevron" />
                  </button>
                );
              })}
            </aside>

            <div className="stack-content">
              <div className="stack-comment">technologies I work with</div>

              <h3>{selected.title}</h3>

              <div className="stack-technologies" key={active}>
                {selected.technologies.map((tech, index) => {
                  const CustomIcon = customIcons[tech] || Code2;

                  return (
                    <div
                      className="stack-tech"
                      key={tech}
                      style={{
                        animationDelay: `${index * 45}ms`,
                      }}
                    >
                      {techLogos[tech] ? (
                        <i
                          className={`devicon-${techLogos[tech]} colored tech-logo`}
                          aria-hidden="true"
                        />
                      ) : (
                        <CustomIcon
                          size={40}
                          className="tech-logo"
                          aria-hidden="true"
                        />
                      )}

                      <span>{tech}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="stack-status">
            <span className="stack-status-active">● Tech stack</span>

            <span>{selected.technologies.length} technologies</span>
          </div>
        </div>
      </div>
    </section>
  );
}
