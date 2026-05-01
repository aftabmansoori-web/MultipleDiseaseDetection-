import React from 'react';

function LoadingSpinner({ size = 'medium' }) {
  const sizes = {
    small: { width: 16, borderWidth: 2 },
    medium: { width: 24, borderWidth: 3 },
    large: { width: 40, borderWidth: 4 },
  };
  
  const { width, borderWidth } = sizes[size] || sizes.medium;

  return (
    <div className="loading-spinner" style={{ width, height: width, borderWidth }}>
      <style>{`
        .loading-spinner {
          border: ${borderWidth}px solid rgba(255,255,255,0.2);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default LoadingSpinner;