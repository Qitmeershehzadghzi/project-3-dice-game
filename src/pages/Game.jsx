import React, { useState } from 'react';
// import ControlButtons from '../components/ControlButtons';
import Dice from '../components/Dice';
import NumberSelector from '../components/NumberSelector';
import ScoreBoard from '../components/ScoreBoard';

export default function Game() {
  const [selectedNum, setSelectedNum] = useState();
  const [score, setScore] = useState(0);
  const [currentDice, setCurrentDice] = useState(1);
  const [showRules, setShowRules] = useState(false);

  let generateNum = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const rollDice = () => {
    if (!selectedNum) {
      return alert('please choose the number');
    }
    const randomNumber = generateNum(1, 6);
    setCurrentDice(randomNumber);

    if (selectedNum === randomNumber) {
      setScore((prev) => prev + randomNumber);
    } else {
      setScore((prev) => prev - randomNumber);
      setSelectedNum(undefined);
    }
  };

  const gameContainerStyle = {
    textAlign: 'center',
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
  };

  const buttonContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    margin: '20px 0',
  };

  const buttonStyle = {
    margin: '10px',
    padding: '12px 25px',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  };

  const resetButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#d32f2f',
  };

  const rulesButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#1976d2',
  };

  const rulesContainerStyle = {
    backgroundColor: '#f1f8e9',
    border: '1px solid #c5e1a5',
    borderRadius: '8px',
    padding: '15px',
    marginTop: '20px',
    maxWidth: '500px',
    margin: '20px auto',
    textAlign: 'left',
  };

  return (
    <div style={gameContainerStyle}>
      <Dice rollDice={rollDice} currentDice={currentDice} />
      <NumberSelector selectedNum={selectedNum} setSelectedNum={setSelectedNum} />
      <ScoreBoard Score={score} />

      <div style={buttonContainerStyle}>
        <button
          onClick={() => setScore(0)}
          style={resetButtonStyle}
        >
          Reset Score
        </button>
        <button
          onClick={() => setShowRules((prev) => !prev)}
          style={rulesButtonStyle}
        >
          {showRules ? 'Hide Rules' : 'Show Rules'}
        </button>
      </div>

      {showRules && (
        <div style={rulesContainerStyle}>
          <h3 style={{ marginTop: '0', color: '#2e7d32' }}>🎲 Game Rules:</h3>
          <ul style={{ paddingLeft: '20px', marginBottom: '0' }}>
            <li>Select a number between 1 and 6.</li>
            <li>Click the dice to roll.</li>
            <li>If the dice number matches your selected number, you gain that number in score.</li>
            <li>If not, that number is subtracted from your score.</li>
            <li>Click "Reset Score" to start over.</li>
          </ul>
        </div>
      )}
    </div>
  );
}