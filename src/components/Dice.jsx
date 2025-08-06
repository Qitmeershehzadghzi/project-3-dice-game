import React, { useState } from 'react';

export default function Dice({currentDice, rollDice}) {
  const containerStyle = {
    textAlign: 'center',
    padding: '20px',
  };

  const diceImageStyle = {
    width: '150px',
    height: '150px',
    cursor: 'pointer',
    transition: 'transform 0.5s ease',
  };

  const buttonStyle = {
    marginTop: '20px',
    padding: '12px 30px',
    fontSize: '1rem',
    backgroundColor: '#1976d2',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  };

  return (
    <div style={containerStyle}>
      <div onClick={rollDice}>
        <img 
          src={`/dices/dice_${currentDice}.png`} 
          alt="dice" 
          style={diceImageStyle} 
        />
      </div>
      <button 
        onClick={rollDice}
        style={buttonStyle}
      >
        Click to Roll Dice
      </button>
    </div>
  );
}