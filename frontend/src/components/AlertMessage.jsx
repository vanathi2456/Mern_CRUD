import React, { useEffect } from 'react';

const AlertMessage = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    // Automatically close after 5 seconds
    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';

  return (
    <div 
      className={`alert alert-glass ${isSuccess ? 'alert-glass-success' : 'alert-glass-danger'} d-flex align-items-center justify-content-between p-3 mb-4`} 
      role="alert"
    >
      <div className="d-flex align-items-center gap-2">
        {isSuccess ? (
          <i className="bi bi-check-circle-fill fs-5"></i>
        ) : (
          <i className="bi bi-exclamation-triangle-fill fs-5"></i>
        )}
        <span className="small">{message}</span>
      </div>
      {onClose && (
        <button 
          type="button" 
          className="btn-close btn-close-white-custom" 
          onClick={onClose} 
          aria-label="Close"
        ></button>
      )}
    </div>
  );
};

export default AlertMessage;
