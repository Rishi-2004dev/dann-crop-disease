import React, { useState } from 'react';
import ImageViewerModal from './ImageViewerModal';

export default function TSNESection() {
  const [imageError, setImageError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <section id="tsne-section" className="section" style={styles.section}>
      <div className="container" style={styles.container}>
        <h2 className="section-title">Feature Space Analysis</h2>
        <p className="section-subtitle">
          Analyzing feature distributions between PlantVillage (Source) and CCMT Ghana (Target) domains using t-SNE projections.
        </p>

        <style>{`
          @media (max-width: 992px) {
            .tsne-content-wrapper {
              flex-direction: column !important;
              gap: 30px !important;
            }
            .tsne-left-col, .tsne-right-col {
              width: 100% !important;
              max-width: 100% !important;
            }
          }
        `}</style>

        <div style={styles.contentWrapper} className="tsne-content-wrapper">
          {/* Left Column - 40% */}
          <div style={styles.infoWrapper} className="tsne-left-col">
            <div className="card" style={styles.explanationCard}>
              <h4 style={styles.explanationTitle}>Domain-level Alignment vs. Class Misalignment</h4>
              <p style={styles.explanationText}>
                <strong>Left (Domain-colored plot):</strong> Shows successful marginal alignment. The feature representation of both domains (lab-controlled source and field-captured target) overlap closely, demonstrating that the Gradient Reversal Layer succeeded in stripping domain-specific details.
              </p>
              <p style={styles.explanationText}>
                <strong>Right (Class-colored plot):</strong> Reveals class-conditional misalignment. Although domains are aligned globally, features belonging to identical crop diseases in the source and target domains fail to cluster together. This class-conditional shift is the root cause of the accuracy gap on the field test data.
              </p>
            </div>
          </div>

          {/* Right Column - 60% */}
          <div style={styles.visualContainer} className="tsne-right-col">
            {imageError ? (
              <div className="tsne-placeholder" style={styles.placeholder}>
                <div style={styles.placeholderIcon}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <h4 className="tsne-placeholder-accent">t-SNE visualization not available</h4>
                <p style={styles.placeholderText}>
                  Please place <strong>tsne_dann_512dim_1500samples.png</strong> inside the <code>public/assets/</code> folder.
                </p>
              </div>
            ) : (
              <div style={styles.imageWrapper} className="fade-in">
                <img 
                  src="/assets/tsne_dann_512dim_1500samples.png" 
                  alt="t-SNE visualization of DANN feature space showing source and target domain distributions" 
                  style={{ ...styles.image, cursor: 'zoom-in' }} 
                  onError={handleImageError}
                  onClick={() => setIsModalOpen(true)}
                  title="Click to view full-screen interactive visualization"
                />
              </div>
            )}

            <div style={styles.captionContainer}>
              <span style={styles.captionLabel}>t-SNE Plot Reference</span>
              <p style={styles.captionText}>
                <strong>t-SNE (512-dim, 1500 samples/domain)</strong> — Source (blue) and Target (red) after DANN training. Click image to open interactive full-screen viewer.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen interactive image viewer */}
      {isModalOpen && !imageError && (
        <ImageViewerModal 
          src="/assets/tsne_dann_512dim_1500samples.png"
          alt="t-SNE visualization of DANN feature space showing source and target domain distributions"
          caption="t-SNE (512-dim, 1500 samples/domain) — Source (blue) and Target (red) after DANN training"
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid var(--border)',
    paddingTop: '100px',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  contentWrapper: {
    display: 'flex',
    flexDirection: 'row',
    gap: '40px',
    alignItems: 'center',
    width: '100%',
    marginTop: '1.5rem',
  },
  visualContainer: {
    width: 'calc(65% - 20px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1.5rem',
  },
  imageWrapper: {
    width: '100%',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '1rem',
    backgroundColor: '#FAF8F5',
    boxShadow: 'var(--shadow-sm)',
  },
  image: {
    width: '100%',
    minHeight: '400px',
    maxWidth: 'none',
    display: 'block',
    borderRadius: '8px',
    objectFit: 'contain',
  },
  placeholder: {
    width: '100%',
    maxWidth: '650px',
    backgroundColor: '#FAF8F5',
    padding: '3rem 2.5rem',
    borderRadius: '12px',
    border: '2px dashed var(--border)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    color: 'var(--text-muted)',
  },
  placeholderIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: '#fef3c7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: '0.92rem',
    maxWidth: '380px',
    lineHeight: '1.5',
    textAlign: 'center',
  },
  infoWrapper: {
    width: 'calc(35% - 20px)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    textAlign: 'left',
  },
  captionContainer: {
    borderLeft: '3px solid var(--primary)',
    paddingLeft: '1rem',
    width: '100%',
    boxSizing: 'border-box',
  },
  captionLabel: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--primary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    display: 'block',
    marginBottom: '0.25rem',
  },
  captionText: {
    fontSize: '0.95rem',
    color: 'var(--text)',
    margin: 0,
  },
  explanationCard: {
    backgroundColor: '#fcfbfa',
    padding: '2rem',
  },
  explanationTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text)',
    marginBottom: '1rem',
  },
  explanationText: {
    fontSize: '0.92rem',
    lineHeight: '1.6',
    color: 'var(--text-muted)',
    marginBottom: '1rem',
  }
};
// Make sure last paragraph doesn't have margin bottom
styles.explanationCard.children = {
  lastChild: {
    marginBottom: 0
  }
};
