import React from 'react';

const CLASS_FORMATTER = {
  "maize_healthy": "Maize (Healthy)",
  "maize_leaf_blight": "Maize Leaf Blight (Exserohilum turcicum)",
  "maize_leaf_spot": "Maize Leaf Spot (Gray Leaf Spot)",
  "tomato_healthy": "Tomato (Healthy)",
  "tomato_leaf_blight": "Tomato Leaf Blight (Late Blight)",
  "tomato_leaf_curl": "Tomato Yellow Leaf Curl Virus",
  "tomato_septoria": "Tomato Septoria Leaf Spot"
};

/**
 * Formats a database class name into human-readable string.
 */
function formatClassName(className) {
  if (CLASS_FORMATTER[className]) {
    return CLASS_FORMATTER[className];
  }
  
  // Fallback formatter
  return className
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function ResultCard({ classLabel, confidence, isHighest }) {
  const percentage = (confidence * 100).toFixed(1);
  const formattedName = formatClassName(classLabel);

  return (
    <div 
      style={{
        ...styles.card,
        borderColor: isHighest ? 'var(--primary)' : 'var(--border)',
        backgroundColor: isHighest ? 'var(--primary-light)' : '#ffffff',
        borderWidth: isHighest ? '2px' : '1px',
        boxShadow: isHighest ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      }}
    >
      <div style={styles.header}>
        <div style={styles.nameContainer}>
          {isHighest && (
            <span style={styles.badge}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginRight: '3px' }}>
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Top Match
            </span>
          )}
          <span style={{ 
            ...styles.className, 
            fontWeight: isHighest ? '700' : '600',
            color: isHighest ? 'var(--primary)' : 'var(--text)'
          }}>
            {formattedName}
          </span>
        </div>
        <span style={{ 
          ...styles.percentage,
          color: isHighest ? 'var(--primary)' : 'var(--accent)',
          fontWeight: '700'
        }}>
          {percentage}%
        </span>
      </div>

      <div style={styles.progressBarContainer}>
        <div 
          style={{
            ...styles.progressBarFill,
            width: `${percentage}%`,
            backgroundColor: isHighest ? 'var(--primary)' : 'var(--accent)',
          }}
        />
      </div>
    </div>
  );
}

const styles = {
  card: {
    borderStyle: 'solid',
    borderRadius: '10px',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    transition: 'var(--transition)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '1rem',
  },
  nameContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '0.35rem',
  },
  className: {
    fontSize: '0.98rem',
    lineHeight: '1.3',
    textAlign: 'left',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.15rem 0.45rem',
    borderRadius: '4px',
    backgroundColor: 'var(--primary)',
    color: '#ffffff',
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  percentage: {
    fontSize: '1.15rem',
    fontVariantNumeric: 'tabular-nums',
  },
  progressBarContainer: {
    width: '100%',
    height: '8px',
    backgroundColor: '#eae3d8',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 0.8s cubic-bezier(0.1, 0.8, 0.2, 1)',
  }
};
