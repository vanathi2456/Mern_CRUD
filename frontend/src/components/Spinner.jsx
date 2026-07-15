import React from 'react';

const Spinner = ({ message = 'Loading student records...' }) => {
  return (
    <div className="spinner-container">
      <div className="glow-spinner mb-3"></div>
      <p className="text-secondary small font-monospace">{message}</p>
    </div>
  );
};

export default Spinner;
