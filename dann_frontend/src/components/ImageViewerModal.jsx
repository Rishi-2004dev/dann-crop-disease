import React, { useState, useEffect, useRef } from 'react';

export default function ImageViewerModal({ src, alt, caption, onClose }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const modalRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0 });
  
  // Touch references for mobile gestures
  const touchStartRef = useRef({ x: 0, y: 0 });
  const touchStartScaleRef = useRef(1);
  const lastTouchDistanceRef = useRef(0);

  // Trap focus and close on Escape key or lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll('button');
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Focus close button on mount
    const closeBtn = modalRef.current?.querySelector('[aria-label="Close image viewer"]');
    if (closeBtn) {
      closeBtn.focus();
    }

    // Lock page background scrolling while modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  // Handle zoom in/out/reset actions
  const handleZoomIn = () => {
    setScale((prev) => Math.min(5, prev + 0.5));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(1, prev - 0.5);
      if (next === 1) {
        setPosition({ x: 0, y: 0 }); // reset pan on full zoom out
      }
      return next;
    });
  };

  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Mouse wheel zoom
  const handleWheel = (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 0.25 : -0.25;
    setScale((prev) => {
      const next = Math.max(1, Math.min(5, prev + factor));
      if (next === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return next;
    });
  };

  // Mouse Dragging (Pan)
  const handleMouseDown = (e) => {
    if (scale === 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e) => {
    if (!isDragging || scale === 1) return;
    const x = e.clientX - dragStartRef.current.x;
    const y = e.clientY - dragStartRef.current.y;
    setPosition({ x, y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch Dragging & Pinch Zooming (Mobile)
  const handleTouchStart = (e) => {
    const touches = e.touches;
    if (touches.length === 1) {
      // Single finger drag initialization
      setIsDragging(true);
      touchStartRef.current = { x: touches[0].clientX - position.x, y: touches[0].clientY - position.y };
    } else if (touches.length === 2) {
      // Two finger pinch initialization
      setIsDragging(false);
      const distance = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      );
      lastTouchDistanceRef.current = distance;
      touchStartScaleRef.current = scale;
    }
  };

  const handleTouchMove = (e) => {
    const touches = e.touches;
    if (touches.length === 1 && scale > 1) {
      // Panning
      const x = touches[0].clientX - touchStartRef.current.x;
      const y = touches[0].clientY - touchStartRef.current.y;
      setPosition({ x, y });
    } else if (touches.length === 2) {
      // Pinch to zoom
      const distance = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      );
      const ratio = distance / lastTouchDistanceRef.current;
      setScale(() => {
        const next = Math.max(1, Math.min(5, touchStartScaleRef.current * ratio));
        if (next === 1) {
          setPosition({ x: 0, y: 0 });
        }
        return next;
      });
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Close modal when user clicks on background overlay
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Dynamic cursor style
  const getCursorStyle = () => {
    if (scale === 1) return 'zoom-in';
    return isDragging ? 'grabbing' : 'grab';
  };

  return (
    <div 
      ref={modalRef}
      className="modal-overlay" 
      role="dialog" 
      aria-modal="true"
      onClick={handleOverlayClick}
    >
      {/* Floating Control Buttons */}
      <div className="modal-controls">
        <button 
          onClick={handleZoomIn} 
          className="modal-btn" 
          title="Zoom In"
          disabled={scale >= 5}
        >
          +
        </button>
        <button 
          onClick={handleZoomOut} 
          className="modal-btn" 
          title="Zoom Out"
          disabled={scale <= 1}
        >
          −
        </button>
        <button 
          onClick={handleReset} 
          className="modal-btn modal-btn-reset" 
          title="Reset View"
        >
          Reset
        </button>
        <button 
          onClick={onClose} 
          className="modal-btn" 
          aria-label="Close image viewer"
          title="Close"
          style={{ backgroundColor: '#991b1b' }}
        >
          ×
        </button>
      </div>

      {/* Main Image Viewport */}
      <div className="modal-content-container" onClick={handleOverlayClick}>
        <div 
          className="modal-image-wrapper" 
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: getCursorStyle() }}
        >
          <img 
            src={src} 
            alt={alt} 
            className="modal-image"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            }}
            draggable="false"
          />
        </div>
      </div>

      {/* Zoom Display Badge */}
      <div className="modal-zoom-display">
        ZOOM: {Math.round(scale * 100)}%
      </div>
    </div>
  );
}
