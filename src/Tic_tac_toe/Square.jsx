import React, { useState, useEffect } from 'react';

const Square = ({ onClick, value, isWinning, index }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (value) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <div 
      onClick={onClick}
      className={`square ${isWinning ? 'winning' : ''} ${isAnimating ? 'placing' : ''}`}
    >
      <span className={`mark ${value ? 'visible' : ''}`}>
        {value === "X" ? "❌" : value === "O" ? "⭕" : value}
      </span>
    </div>
  );
};

export default Square;