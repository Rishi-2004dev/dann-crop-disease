import React, { useState, useEffect, useRef } from 'react';
import { predictDisease } from '../services/api';
import ResultCard from './ResultCard';

export default function Predictor() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [domainWarning, setDomainWarning] = useState('');
  
  const fileInputRef = useRef(null);

  // Clean up object URL when component unmounts or file changes
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const validateAndSelectFile = (file) => {
    if (!file) return;

    // Clear previous predictions, warnings, and errors when a new file selection is attempted
    setPredictions([]);
    setDomainWarning('');
    setError(null);

    // Validate type: accept JPG/PNG only
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const extensionCheck = /\.(jpe?g|png)$/i.test(file.name);
    
    if (!validTypes.includes(file.type) && !extensionCheck) {
      setError('Invalid file type. Only JPG and PNG are allowed.');
      setSelectedFile(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      return;
    }

    // Validate size: max 10MB
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setError(`File is too large (${(file.size / (1024 * 1024)).toFixed(2)}MB). Max 10MB allowed.`);
      setSelectedFile(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (isLoading) return;
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (isLoading) return;
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    validateAndSelectFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    validateAndSelectFile(file);
  };

  const triggerFileSelect = () => {
    if (isLoading) return;
    fileInputRef.current.click();
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setPredictions([]);
    setDomainWarning('');
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePredict = async () => {
    if (!selectedFile || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await predictDisease(selectedFile);
      setPredictions(result.predictions || []);
      setDomainWarning(result.domain_warning || '');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="predictor-section" className="section" style={styles.section}>
      <div className="container">
        <h2 className="section-title">Analyze Crop Image</h2>
        <p className="section-subtitle">
          Upload a clear field photo of your tomato or maize crop leaf. The DANN model will run domain-invariant feature extraction to identify diseases.
        </p>

        <div className="grid-2" style={styles.grid}>
          {/* Upload Area */}
          <div style={styles.cardWrapper}>
            <div 
              style={{
                ...styles.dropZone,
                borderColor: isDragging ? 'var(--primary)' : 'var(--border)',
                backgroundColor: isDragging ? 'var(--primary-light)' : '#ffffff',
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept=".jpg,.jpeg,.png" 
                style={{ display: 'none' }}
                disabled={isLoading}
              />

              {previewUrl ? (
                <div style={styles.previewContainer} onClick={(e) => e.stopPropagation()}>
                  <img src={previewUrl} alt="Crop Leaf Preview" style={styles.previewImage} />
                  {!isLoading && (
                    <button 
                      onClick={handleClear} 
                      style={styles.clearBtn}
                      title="Remove image"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  )}
                </div>
              ) : (
                <div style={styles.dropZoneContent}>
                  <div style={styles.uploadIconContainer}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <h4 style={styles.uploadTitle}>Drag and drop image here</h4>
                  <p style={styles.uploadSubtitle}>or click to select file from device</p>
                  <span style={styles.fileHint}>JPEG, JPG or PNG (max 10MB)</span>
                </div>
              )}
            </div>

            {/* Error or validation message */}
            {error && (
              <div className="alert alert-error fade-in" style={styles.errorAlert}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px', flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <span>{error}</span>
              </div>
            )}

            {/* Action buttons */}
            <div style={styles.actionContainer}>
              <button 
                onClick={handlePredict}
                disabled={!selectedFile || isLoading}
                className="btn btn-primary"
                style={{ ...styles.predictBtn, width: '100%' }}
              >
                {isLoading ? 'Processing...' : 'Analyze Image'}
              </button>
            </div>
          </div>

          {/* Results Area */}
          <div style={styles.resultsCard}>
            {isLoading ? (
              <div style={styles.loadingContainer}>
                <div className="spinner"></div>
                <h4 style={styles.loadingTitle}>Model is waking up...</h4>
                <p style={styles.loadingSubtitle}>
                  This may take up to 60 seconds on the first request because the API is deployed on a free Render instance that spins down when idle.
                </p>
              </div>
            ) : predictions.length > 0 ? (
              <div className="fade-in" style={styles.resultsContainer}>
                <h3 style={styles.resultsTitle}>Prediction Results</h3>
                <div style={styles.resultsList}>
                  {predictions.map((pred, index) => (
                    <ResultCard 
                      key={pred.class} 
                      classLabel={pred.class} 
                      confidence={pred.confidence} 
                      isHighest={index === 0}
                    />
                  ))}
                </div>

                {domainWarning && (
                  <div className="alert alert-warning" style={styles.warningAlert}>
                    <div style={styles.warningAlertHeader}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px', flexShrink: 0 }}>
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                        <line x1="12" y1="9" x2="12" y2="13"></line>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                      </svg>
                      <strong>Domain Warning</strong>
                    </div>
                    <p style={styles.warningText}>{domainWarning}</p>
                  </div>
                )}
              </div>
            ) : (
              <div style={styles.emptyResults}>
                <div style={styles.emptyIconContainer}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cfc5b3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
                <h4>Awaiting Crop Image</h4>
                <p>Upload a photo of a crop leaf and click "Analyze Image" to view the predicted classes and confidence scores.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#FAF8F5',
    borderBottom: '1px solid var(--border)',
  },
  grid: {
    alignItems: 'stretch',
    marginTop: '1.5rem',
  },
  cardWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  dropZone: {
    border: '2.5px dashed var(--border)',
    borderRadius: '12px',
    padding: '2.5rem 1.5rem',
    textAlign: 'center',
    transition: 'var(--transition)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '280px',
  },
  dropZoneContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  uploadIconContainer: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
  },
  uploadTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--text)',
    marginBottom: '0.25rem',
  },
  uploadSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    marginBottom: '0.75rem',
  },
  fileHint: {
    fontSize: '0.8rem',
    color: '#8c8475',
    backgroundColor: '#eae3d8',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    fontWeight: '500',
  },
  previewContainer: {
    position: 'relative',
    width: '100%',
    maxHeight: '300px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: '8px',
    border: '1px solid var(--border)',
  },
  previewImage: {
    maxWidth: '100%',
    maxHeight: '280px',
    objectFit: 'contain',
  },
  clearBtn: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    color: '#ffffff',
    border: 'none',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '0.25rem',
    borderRadius: '8px',
  },
  actionContainer: {
    marginTop: '0.5rem',
  },
  predictBtn: {
    padding: '0.9rem 1.5rem',
    fontSize: '1rem',
  },
  resultsCard: {
    backgroundColor: '#ffffff',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '380px',
  },
  emptyResults: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: 'var(--text-muted)',
    padding: '2rem',
  },
  emptyIconContainer: {
    marginBottom: '1rem',
    opacity: 0.8,
  },
  loadingContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '1rem',
  },
  loadingTitle: {
    fontSize: '1.2rem',
    color: 'var(--primary)',
    marginBottom: '0.5rem',
  },
  loadingSubtitle: {
    fontSize: '0.9rem',
    maxWidth: '380px',
    color: 'var(--text-muted)',
    lineHeight: '1.5',
  },
  resultsContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  resultsTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--text)',
    marginBottom: '1.5rem',
    borderBottom: '2px solid var(--primary-light)',
    paddingBottom: '0.5rem',
  },
  resultsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    flex: 1,
  },
  warningAlert: {
    marginTop: '1.5rem',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  warningAlertHeader: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.95rem',
  },
  warningText: {
    fontSize: '0.85rem',
    color: 'var(--warning-text)',
    margin: 0,
    lineHeight: '1.4',
  }
};
