export default function Footer() {
  const handleClick = (e) => {
    e.preventDefault();
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>© 2026 Yessine Akaichi. Built with care, deployed on Netlify.</span>
        <a href="#top" className="back-top" onClick={handleClick}>
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
