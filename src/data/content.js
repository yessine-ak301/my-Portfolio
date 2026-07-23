// ============================================================
// All your portfolio content lives here.
// Want to add a job, a project, or change a link? Edit this file only —
// you should never need to touch the component files for content updates.
// ============================================================

export const profile = {
  name: "Med Yessine Akaichi",
  firstName: "Yessine",
  role: "Full Stack Engineer",
  roleSub: "Microservices & Cloud",
  tagline:
    "I design and ship backend systems that don't fall over - NestJS microservices talking through RabbitMQ, Redis doing the heavy lifting, deployed on AWS ECS with pipelines that actually deploy on push.",
  location: "Based in Tunis, TN",
  remote: "Remote · USA client",
  availability: "Open to new roles",
  email: "yessineakaichi09@gmail.com",
  phone: "+216 54 267 101",
  phoneHref: "+21654267101",
  linkedin: "linkedin.com/in/yessine-akaichi",
  linkedinHref: "https://linkedin.com/in/yessine-akaichi",
  github: "github.com/yessine-ak301",
  githubHref: "https://github.com/yessine-ak301",
  resumeFile: "/Yessine_akaichi-EN.pdf", // drop your PDF in /public with this name
};

export const stackCards = [
  {
    title: "frontend",
    status: "stable",
    items: ["React · Redux · Ant Design", "Formik · Bootstrap"],
  },
  {
    title: "backend",
    status: "stable",
    items: ["NestJS · Express · TypeScript", "RabbitMQ · MongoDB"],
  },
  {
    title: "infra",
    status: "stable",
    items: ["Docker · AWS ECS", "GitLab CI/CD · Redis"],
  },
  {
    title: "automation",
    status: "stable",
    items: ["Playwright · Fingerprinting", "Proxy & cookie management"],
  },
];

export const experience = [
  {
    company: "Data Devs LLC",
    dates: "May 2024 — Present",
    role: "Full Stack Developer — Multi-Platform Scraping SaaS",
    location: "Remote, USA",
    current: true,
    bullets: [
      "Designed high-performance NestJS microservices to extract, process, and structure data from TikTok, Instagram, and Twitter.",
      "Built automation systems with Playwright, including fingerprint management, cookies, and proxy handling.",
      "Built a token management system on Redis for security, performance, and high availability.",
      "Orchestrated inter-service communication with RabbitMQ behind a gateway-based architecture.",
      "Managed CI/CD deployment to AWS ECS through GitLab pipelines.",
      "Built dynamic ReactJS interfaces for real-time data visualization.",
    ],
    tags: ["NestJS", "TypeScript", "ReactJS", "Playwright", "Redis", "Docker", "AWS ECS", "GitLab", "MongoDB", "RabbitMQ"],
  },
  {
    company: "ITGust Startup",
    dates: "Jan 2024 — Jul 2024",
    role: "Full Stack Intern — E-learning Platform",
    location: "Tunis, Tunisia",
    current: false,
    bullets: [
      "Developed NestJS APIs with Passport and Guards, plus front and back-office interfaces in Bootstrap.",
      "Implemented AI-based CV filtering and integrated third-party APIs.",
      "Worked with Redux in a Scrum team, covering testing and API integration.",
    ],
    tags: ["NestJS", "Express", "ReactJS", "Redux", "MongoDB", "Bootstrap", "Python", "Flask"],
  },
  {
    company: "EBuild Startup",
    dates: "Jun 2022 — Aug 2022",
    role: "Front-End Intern — HR Management Application",
    location: "Ariana, Tunisia",
    current: false,
    bullets: [
      "Developed responsive Angular interfaces and integrated REST APIs.",
      "Participated in code reviews and bug fixing.",
    ],
    tags: ["Angular", "Laravel", "Bootstrap", "MySQL"],
  },
  {
    company: "BIAT Bank",
    dates: "Jan 2020 — Jun 2020",
    role: "Full Stack Intern — Banking Services Management",
    location: "Tunis, Tunisia",
    current: false,
    bullets: [
      "Developed web and mobile interfaces with Angular and Ionic.",
      "Built APIs with Spring Boot, secured with JWT authentication.",
      "Developed back-office features for service management.",
    ],
    tags: ["Angular", "Spring Boot", "Ionic", "Bootstrap", "MySQL"],
  },
];

export const projects = [
  {
    featured: true,
    tag: "capstone project",
    status: "final study program",
    title: "SKilluplift",
    description:
      "A full-stack recruitment and upskilling platform. React on the front, NestJS on the back, with a recruiter management interface, an admin task/response system, and multi-field profile editing wired through Redux.",
    points: [
      "Recruiter edit/delete flows using Ant Design modals and SweetAlert confirmations",
      "Admin interface modeling a task-to-many-responses relationship",
      "Centered, responsive modals and consistent action-column patterns across tables",
    ],
    stack: ["React", "Redux", "Formik", "Ant Design", "NestJS", "TypeScript"],
  },
  {
    featured: false,
    tag: "devops",
    title: "CI/CD Pipeline Implementation",
    description:
      "End-to-end pipeline covering build, quality gates, and artifact storage — the foundation I still build on today.",
    stack: ["Docker", "Jenkins", "SonarQube", "Nexus", "Grafana"],
  },
  {
    featured: false,
    tag: "ai / data",
    title: "Social Marketing & Emotion Detection",
    description:
      "Customer satisfaction analysis using AI-based sentiment detection, paired with a real-time bidding system secured with JWT.",
    stack: ["Python", "AI/ML", "JWT"],
  },
  {
    featured: false,
    tag: "full-stack",
    title: "Doctourna",
    description:
      "Secure medical appointment management platform, with a health forum, articles, and a video-purchasing feature.",
    stack: ["Angular", "Spring Boot", "MySQL"],
  },
];

export const education = [
  {
    school: "ESPRIT",
    dates: "2021 — 2024",
    degree: "Engineering Degree, Computer Science - Web Development",
    location: "Tunis, Tunisia",
  },
  {
    school: "ISET",
    dates: "2017 — 2020",
    degree: "Bachelor's Degree, Information Systems Development",
    location: "Zaghouan, Tunisia",
  },
  {
    school: "Farhat Hached Technical High School",
    dates: "2013 — 2016",
    degree: "High School Diploma, Computer Science",
    location: "Rades, Tunisia",
  },
];

export const certificates = [
  { org: "NVIDIA", label: "Natural Language Processing (NLP)" },
  { org: "IoT Certification", label: "" },
  { org: "Microsoft", label: "JavaScript Programming" },
];

export const languages = [
  { name: "Arabic", level: "native", percent: 100 },
  { name: "English", level: "B2", percent: 70 },
  { name: "French", level: "B2", percent: 65 },
  { name: "Deutsch", level: "B2", percent: 60 },
];
