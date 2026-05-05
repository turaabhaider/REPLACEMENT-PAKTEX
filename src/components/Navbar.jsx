import React, { useState, useEffect } from 'react';
import './Shared.css'; 

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 70; 
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar-container ${isScrolled || menuOpen ? 'scrolled' : ''}`}>
      <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        PTX
      </div>

      {/* The Boxed Hamburger Button - Only visible on phone via CSS */}
      <div className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        <div className="hamburger-box">
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </div>
      </div>

      <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        <li onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMenuOpen(false); }}>HOME</li>
        <li onClick={() => scrollToSection('about')}>ABOUT</li>
        <li onClick={() => scrollToSection('services')}>SERVICES</li>
        <li onClick={() => scrollToSection('ethics')}>ETHICS</li>
        <li onClick={() => scrollToSection('fabrics')}>FABRICS</li>
        <li onClick={() => scrollToSection('news')}>NEWS</li>
      </ul>
    </nav>
  );
};

export default Navbar;