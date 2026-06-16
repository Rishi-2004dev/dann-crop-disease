import React, { useState } from 'react';

export default function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);

  // Link order: Home | About | Try Model | Analysis
  const navLinks = [
    { name: 'Home', target: 'hero-section' },
    { name: 'About', target: 'about-section' },
    { name: 'Try Model', target: 'predictor-section' },
    { name: 'Analysis', target: 'tsne-section' }
  ];

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Logo */}
        <a href="#hero-section" onClick={(e) => handleScroll(e, 'hero-section')} className="navbar-logo">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 2 2 4a7 7 0 0 1-10 14z" />
            <path d="M19 10a5 5 0 0 0-5-5" />
          </svg>
          <span style={{ fontWeight: '700' }}>CropAdapt</span>
        </a>

        {/* Desktop Menu */}
        <nav className="navbar-menu">
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => handleScroll(e, link.target)}
              className={`navbar-link ${activeSection === link.target ? 'active' : ''}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle navigation menu">
          {isOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>

        {/* Mobile Dropdown Menu (within pill scope) */}
        <div className={`navbar-mobile-menu ${isOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => handleScroll(e, link.target)}
              className={`navbar-mobile-link ${activeSection === link.target ? 'active' : ''}`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
