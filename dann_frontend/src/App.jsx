import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Predictor from './components/Predictor';
import About from './components/About';
import TSNESection from './components/TSNESection';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('hero-section');
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    let hideTimer = null;
    const sentinel = document.getElementById('footer-sentinel');
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsFooterVisible(true);
          if (hideTimer) clearTimeout(hideTimer);
          hideTimer = setTimeout(() => {
            setIsFooterVisible(false);
          }, 240000);
        } else {
          setIsFooterVisible(false);
          if (hideTimer) clearTimeout(hideTimer);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(sentinel);

    return () => {
      observer.unobserve(sentinel);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    // 1. Scroll-reveal Observer: triggers the fade-in + slide-up CSS transition
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // triggers slightly before entering viewport
      }
    );

    const revealElements = document.querySelectorAll('.reveal-section');
    revealElements.forEach((el) => revealObserver.observe(el));

    // 2. Active Section Navbar Observer: updates active highlighting as sections scroll
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        // Triggers active state when section occupies the upper-middle of viewport
        rootMargin: '-25% 0px -45% 0px',
        threshold: 0
      }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => activeObserver.observe(section));

    return () => {
      revealElements.forEach((el) => revealObserver.unobserve(el));
      sections.forEach((section) => activeObserver.unobserve(section));
    };
  }, []);

  return (
    <div style={styles.app}>
      <Navbar activeSection={activeSection} />
      
      <div className="reveal-section">
        <Hero />
      </div>
      
      <div className="reveal-section">
        <About />
      </div>
      
      <div className="reveal-section">
        <Predictor />
      </div>
      
      <div className="reveal-section">
        <TSNESection />
      </div>
      
      <div id="footer-sentinel" style={{ height: '60px', width: '100%' }}></div>
      <Footer isVisible={isFooterVisible} />
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg)',
  }
};

export default App;
