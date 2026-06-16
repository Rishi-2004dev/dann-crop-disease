import React from 'react';

export default function Footer({ isVisible }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const heroSection = document.getElementById('hero-section');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`footer-pill ${isVisible ? '' : 'hidden'}`}>
      {/* Brand & Copy */}
      <div style={styles.brandContainer}>
        <span style={styles.brand}>DANN Crop</span>
        <span style={styles.copy}>
          © {currentYear} • Academic Research
        </span>
      </div>

      {/* Links Group */}
      <div style={styles.linkGroup}>
        <a 
          href="https://github.com/Rishi-2004dev/dann-crop-disease" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={styles.link}
          title="GitHub Repository"
        >
          <span>GitHub</span>
        </a>

        <a 
          href="https://dann-crop-disease-api.onrender.com/docs" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={styles.link}
          title="API Documentation"
        >
          <span>API Docs</span>
        </a>

        <a 
          href="https://linkedin.com/in/rishi-vishwakarma-902925253" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={styles.link}
          title="LinkedIn Profile"
        >
          <span>LinkedIn</span>
        </a>
      </div>

      {/* Scroll to Top */}
      <button 
        onClick={scrollToTop} 
        style={styles.scrollTopBtn}
        className="scroll-top-btn"
        title="Scroll to Top"
      >
        <svg 
          width="12" 
          height="12" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          style={{ marginRight: '6px' }}
        >
          <line x1="12" y1="19" x2="12" y2="5"></line>
          <polyline points="5 12 12 5 19 12"></polyline>
        </svg>
        Top
      </button>
    </footer>
  );
}

const styles = {
  brandContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  brand: {
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: '700',
    letterSpacing: '-0.01em',
  },
  copy: {
    fontSize: '0.8rem',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  linkGroup: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
  },
  link: {
    color: 'rgba(255, 255, 255, 0.75)',
    textDecoration: 'none',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
  },
  scrollTopBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: '20px',
    color: 'rgba(255, 255, 255, 0.8)',
    padding: '6px 12px',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
  },
};
