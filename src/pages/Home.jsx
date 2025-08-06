import React from 'react';

export default function Home(props) {
  const containerStyle = {
    display: 'flex',
    minHeight: '100vh',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: '0 5%',
    background: 'linear-gradient(135deg, #1a2a6c, #b21f1f, #1a2a6c)',
    backgroundSize: '400% 400%',
    animation: 'gradientBG 15s ease infinite',
    overflow: 'hidden',
    position: 'relative',
    flexDirection: 'row',
  };

  const imgStyle = {
    width: '450px',
    filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.4))',
    animation: 'float 3s ease-in-out infinite',
    zIndex: 1,
  };

  const headStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    zIndex: 2,
  };

  const h1Style = {
    fontSize: '6rem',
    marginBottom: '2rem',
    background: 'linear-gradient(to right, #ffd700, #ffffff, #ffd700)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '0 2px 10px rgba(0,0,0,0.2)',
    letterSpacing: '3px',
    fontFamily: 'Arial Black, sans-serif',
    textTransform: 'uppercase',
  };

  const buttonStyle = {
    padding: '20px 50px',
    fontSize: '1.8rem',
    background: 'linear-gradient(45deg, #ff8c00, #ff0080)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(255,140,0,0.4)',
    fontWeight: 'bold',
    letterSpacing: '1px',
    zIndex: 1,
    position: 'relative',
    transition: 'all 0.3s ease',
  };

  return (
    <>
      <style>
        {`
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes float {
            0% { transform: translateY(0px) rotate(5deg); }
            50% { transform: translateY(-20px) rotate(-5deg); }
            100% { transform: translateY(0px) rotate(5deg); }
          }
        `}
      </style>
      <div style={containerStyle} className="home-container">
        <img src="/dices 1.png" alt="dices" style={imgStyle} className="home-img" />
        <div className="head" style={headStyle}>
          <h1 style={h1Style} className="home-title">DICE GAME</h1>
          <button 
            style={buttonStyle} 
            className="home-btn" 
            onClick={props.onPlay}
          >
            Play now
          </button>
        </div>
      </div>
    </>
  );
}