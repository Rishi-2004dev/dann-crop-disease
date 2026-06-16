import React from 'react';

export default function Hero() {
  const handleScrollToPredictor = (e) => {
    e.preventDefault();
    const predictorSection = document.getElementById('predictor-section');
    if (predictorSection) {
      predictorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" className="hero-section" style={styles.hero}>
      <div className="container" style={styles.container}>
        <div style={styles.badge}>
          <svg 
            width="14" 
            height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{ marginRight: '6px' }}
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 2 2 4a7 7 0 0 1-10 14z" />
            <path d="M19 10a5 5 0 0 0-5-5" />
          </svg>
          Unsupervised Domain Adaptation
        </div>
        
        <h1 style={styles.title}>
          Unsupervised Domain Adaptation <br className="desktop-only" />
          for Crop Disease Detection
        </h1>
        
        <p style={styles.subtitle}>
          Bridging the gap between laboratory datasets and real-world agricultural deployment.
        </p>
        
        <div style={styles.buttonGroup}>
          <button 
            onClick={handleScrollToPredictor}
            className="btn hero-btn-primary"
            style={styles.btnPrimary}
          >
            Try the Model
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </button>
          
          <a 
            href="https://github.com/Rishi-2004dev/dann-crop-disease" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn hero-btn-outline"
            style={styles.btnOutline}
          >
            View on GitHub
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
        </div>
      </div>
      <div style={styles.divider}></div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '90px 0 3rem',
    backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url("/assets/hero-bg.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    zIndex: 2,
    width: '100%',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.4rem 0.9rem',
    borderRadius: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    color: '#ffffff',
    fontSize: '0.85rem',
    fontWeight: '600',
    marginBottom: '2rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    backdropFilter: 'blur(5px)',
    WebkitBackdropFilter: 'blur(5px)',
  },
  title: {
    fontSize: '3.5rem',
    lineHeight: '1.15',
    color: '#ffffff',
    marginBottom: '1.5rem',
    letterSpacing: '-0.02em',
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: '#ffffff',
    opacity: 0.85,
    maxWidth: '750px',
    lineHeight: '1.5',
    marginBottom: '2.5rem',
    textShadow: '0 1px 4px rgba(0, 0, 0, 0.4)',
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px', // 16px gap
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    gap: '0.5rem',
  },
  btnOutline: {
    gap: '0.5rem',
  },
  divider: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.2), transparent)',
  }
};
