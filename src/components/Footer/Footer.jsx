import "./Footer.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const legalLinks = [
    { label: "Terms", href: "#terms" },
    { label: "Privacy", href: "#privacy" },
    { label: "Status", href: "#status" },
    { label: "Security", href: "#security" },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-left">
        <span className="footer-logo">SENTINEL</span>
        <span className="footer-copyright">
          © {currentYear} SENTINEL INFRASTRUCTURE. PRECISION ENGINEERED.
        </span>
      </div>

      <nav className="footer-right">
        <ul>
          {legalLinks.map((link, index) => (
            <li key={index}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;
