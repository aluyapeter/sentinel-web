import "./Header.scss";

const Header = () => {
  return (
    <header className="site-header">
      {/* Brand Section */}
      <div className="header-brand">
        <span className="logo">SENTINEL</span>
      </div>

      {/* Navigation Section */}
      <nav className="header-nav">
        <ul>
          <li className="active">
            <a href="#platform">Platform</a>
          </li>
          <li>
            <a href="#developers">Developers</a>
          </li>
          <li>
            <a href="#pricing">Pricing</a>
          </li>
        </ul>
      </nav>

      {/* Actions Section */}
      <div className="header-actions">
        <button className="btn-create">Create Market</button>
        <span className="ver-line"></span>
        <span className="icon-placeholder">🔔</span>
        <span className="icon-placeholder">⚙️</span>
        <span className="icon-placeholder">👤</span>
      </div>
    </header>
  );
};

export default Header;
