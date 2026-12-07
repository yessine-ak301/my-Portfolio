export default function Nav() {
  const links = [
    { href: "#expertise", label: "Expertise" },
    { href: "#skills", label: "Tech Stack" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  const handleClick = (e, href) => {
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="nav">
      <div className="nav-inner">
        <a
          href="#top"
          className="nav-logo"
          onClick={(e) => handleClick(e, "#top")}
        >
          <span className="dot">$</span> yessine<span className="dot">.</span>
          dev
        </a>
        <nav className="nav-links">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleClick(e, l.href)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="nav-cta"
          onClick={(e) => handleClick(e, "#contact")}
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}
