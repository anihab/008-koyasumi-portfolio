import React, { useState, useEffect } from "react";
import { Link } from "gatsby";
import logo from "../images/logo.png";
// import logoScrolled from "../images/logo-scrolled.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoModalOpen, setLogoModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }

  const openLogoModal = () => {
    setLogoModalOpen(true);
  }

  const closeLogoModal = () => {
    setLogoModalOpen(false);
  }

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="header-inner">
        {/* Center Logo */}
        <div className={`logo-default ${scrolled ? "hidden" : ""}`} onClick={openLogoModal}>
          <img src={logo} alt="Tiger Logo" height="48" />
        </div>

        {/* Logo Modal */}
        <div className={`logo-modal ${logoModalOpen ? "active" : ""}`}>
          <div className="logo-modal-content">
            <img src={logo} alt="Tiger Logo" />
          </div>
          <button className="logo-modal-close" onClick={closeLogoModal}>✕</button>
        </div>

        {/* Hamburger button (visible on mobile) */}
        <button
          type="button"
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation */}
        <nav id="main-nav" className={`${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>ILLUSTRATION</Link>
          <Link to="/storyboard" onClick={() => setMenuOpen(false)}>PROJECTS</Link>
          <Link to="/concept" onClick={() => setMenuOpen(false)}>CONCEPT</Link>
          <Link to="/misc" onClick={() => setMenuOpen(false)}>OTHER</Link>
          <Link to="/profile" onClick={() => setMenuOpen(false)}>PROFILE</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;