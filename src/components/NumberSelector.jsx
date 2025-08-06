import React, { useState } from 'react';

export default function NumberSelector({selectedNum, setSelectedNum}) {
  const arr = [1, 2, 3, 4, 5, 6];

  const containerStyle = {
    padding: '20px',
    backgroundColor: '#e3f2fd',
    borderRadius: '10px',
    maxWidth: '400px',
    margin: '20px auto',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  };

  const numbersContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    flexWrap: 'wrap',
    marginBottom: '15px',
  };

  const numberStyle = {
    fontSize: '20px',
    padding: '10px 15px',
    border: '2px solid #1976d2',
    borderRadius: '6px',
    cursor: 'pointer',
    backgroundColor: '#ffffff',
    color: '#1976d2',
    transition: 'all 0.3s ease',
    width: '50px',
    textAlign: 'center',
  };

  const selectedNumberStyle = {
    ...numberStyle,
    backgroundColor: '#1976d2',
    color: '#ffffff',
    transform: 'scale(1.05)',
    boxShadow: '0 0 10px rgba(25, 118, 210, 0.5)',
  };

  const messageStyle = {
    fontSize: '16px',
    color: '#0d47a1',
    fontWeight: '500',
    minHeight: '24px',
  };

  return (
    <div style={containerStyle}>
      <div style={numbersContainerStyle}>
        {arr.map((value, i) => (
          <div
            key={i}
            onClick={() => setSelectedNum(value)}
            style={selectedNum === value ? selectedNumberStyle : numberStyle}
          >
            {value}
          </div>
        ))}
      </div>
      <div style={messageStyle}>
        {selectedNum ? `You selected: ${selectedNum}` : 'Please choose a number'}
      </div>
    </div>
  );
}