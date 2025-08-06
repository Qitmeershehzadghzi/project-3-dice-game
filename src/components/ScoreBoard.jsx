import React from 'react';

export default function ScoreBoard({Score}) {
  const scoreContainerStyle = {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#fce4ec',
    borderRadius: '10px',
    width: '180px',
    margin: 'auto',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    marginTop: '20px',
    transition: 'all 0.3s ease',
  };

  const scoreStyle = {
    fontSize: '50px',
    margin: '0',
    color: '#c2185b',
    fontWeight: 'bold',
  };

  const labelStyle = {
    fontSize: '18px',
    color: '#880e4f',
    marginTop: '10px',
    fontWeight: '500',
  };

  return (
    <div style={scoreContainerStyle}>
      <h1 style={scoreStyle}>{Score}</h1>
      <p style={labelStyle}>Total score</p>
    </div>
  );
}