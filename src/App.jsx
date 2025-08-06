import React, { useState } from 'react';
import Home from './pages/Home';
import Game from './pages/Game';

export default function App() {
  const [showGame, setShowGame] = useState(false);

  const handlePlay = () => {
    setShowGame(true);
  };

  const appStyle = {
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
    margin: 0,
    padding: 0,
    boxSizing: 'border-box'
  };

  return (
    <div style={appStyle}>
      {showGame ? <Game /> : <Home onPlay={handlePlay} />}
    </div>
  );
}