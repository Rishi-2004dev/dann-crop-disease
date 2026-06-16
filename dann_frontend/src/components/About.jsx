import React from 'react';

export default function About() {
  return (
    <section id="about-section" className="section" style={styles.section}>
      <div className="container">
        <h2 className="section-title">About the Project</h2>
        <p className="section-subtitle">
          Exploring the boundaries of Unsupervised Domain Adaptation (UDA) in real-world agricultural deployments.
        </p>

        <div className="grid-2" style={styles.grid}>
          {/* Column 1: Methodology */}
          <div style={styles.textColumn}>
            <div className="card" style={styles.aboutCard}>
              <div style={styles.cardHeader}>
                <div style={styles.iconContainer}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                    <line x1="12" y1="9" x2="12" y2="13"></line>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                  </svg>
                </div>
                <h3 style={styles.cardTitle}>The Problem</h3>
              </div>
              <p style={styles.cardText}>
                Crop disease models trained in controlled lab environments fail when deployed in real agricultural fields. The visual gap between white-background lab images and complex field scenes causes significant accuracy drops.
              </p>
            </div>

            <div className="card" style={styles.aboutCard}>
              <div style={styles.cardHeader}>
                <div style={styles.iconContainer}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                  </svg>
                </div>
                <h3 style={styles.cardTitle}>The Approach — DANN</h3>
              </div>
              <p style={styles.cardText}>
                Domain-Adversarial Neural Networks (DANN) force the model to learn features that are both disease-discriminative and domain-invariant — using a Gradient Reversal Layer (GRL) that makes source and target distributions indistinguishable to the domain classifier.
              </p>
            </div>
          </div>

          {/* Column 2: Results & Findings */}
          <div style={styles.resultsColumn}>
            <div className="card" style={styles.resultsCard}>
              <h3 style={styles.resultsCardTitle}>Honest Results</h3>
              <p style={styles.resultsCardDesc}>
                Evaluation on the <strong>CCMT Ghana</strong> target validation set reveals the limitations of adversarial marginal alignment:
              </p>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th style={{ textAlign: 'right' }}>CCMT Field Accuracy</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={styles.modelName}>Baseline (Source Only)</td>
                      <td style={styles.accuracyValue}>49.25%</td>
                    </tr>
                    <tr style={styles.highlightRow}>
                      <td style={{ ...styles.modelName, fontWeight: '600' }}>DANN (Final, 30 epochs)</td>
                      <td style={{ ...styles.accuracyValue, fontWeight: '600', color: 'var(--primary)' }}>47.44%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={styles.noteBox}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent)', flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
                <p style={styles.noteText}>
                  Domain alignment succeeded at the feature level (confirmed via t-SNE), but class-conditional misalignment persisted — consistent with DANN's known limitations on extreme visual domain shifts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#f5f0e8',
    borderBottom: '1px solid var(--border)',
  },
  grid: {
    alignItems: 'start',
  },
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  aboutCard: {
    backgroundColor: '#ffffff',
    textAlign: 'left',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  iconContainer: {
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: '1.2rem',
    color: 'var(--text)',
  },
  cardText: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: 'var(--text-muted)',
  },
  resultsColumn: {
    height: '100%',
  },
  resultsCard: {
    backgroundColor: '#ffffff',
    textAlign: 'left',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  resultsCardTitle: {
    fontSize: '1.4rem',
    color: 'var(--text)',
    marginBottom: '0.75rem',
  },
  resultsCardDesc: {
    fontSize: '0.95rem',
    color: 'var(--text-muted)',
    lineHeight: '1.5',
  },
  modelName: {
    color: 'var(--text)',
  },
  accuracyValue: {
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums',
  },
  highlightRow: {
    backgroundColor: 'var(--primary-light)',
  },
  noteBox: {
    marginTop: 'auto',
    backgroundColor: '#FAF8F5',
    borderLeft: '4px solid var(--accent)',
    padding: '1.25rem',
    borderRadius: '0 8px 8px 0',
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'flex-start',
  },
  noteText: {
    fontSize: '0.88rem',
    color: 'var(--text-muted)',
    lineHeight: '1.5',
    margin: 0,
  }
};
