import React, { useState, useEffect } from "react";
import Square from "./Square";


const Board = () => {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winningLine, setWinningLine] = useState([]);

  const winnerLogic = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = () => {
    for (let logic of winnerLogic) {
      const [a, b, c] = logic;
      if (state[a] !== null && state[a] === state[b] && state[a] === state[c]) {
        return { winner: state[a], line: logic };
      }
    }
    return { winner: null, line: [] };
  };

  const { winner, line } = checkWinner();
  const isBoardFull = state.every(cell => cell !== null);

  useEffect(() => {
    setWinningLine(line);
  }, [line]);

  const handleClick = (index) => {
    if (state[index] !== null || winner) {
      return;
    }
    
    const copyState = [...state];
    copyState[index] = isXTurn ? "X" : "O";
    setState(copyState);
    setIsXTurn(!isXTurn);
  };

  const handleReset = () => {
    setState(Array(9).fill(null));
    setIsXTurn(true);
    setWinningLine([]);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">⚡ TIC TAC TOE ⚡</h1>
      
      <div className="status-container">
        {winner ? (
          <>
            <div className="status-message winner-message">
              🎉 Player {winner} Wins! 🎉
            </div>
            <button className="play-again-btn" onClick={handleReset}>
              🎮 Play Again
            </button>
          </>
        ) : isBoardFull ? (
          <>
            <div className="status-message draw-message">
              🤝 It's a Draw! 🤝
            </div>
            <button className="play-again-btn" onClick={handleReset}>
              🔄 Play Again
            </button>
          </>
        ) : (
          <div className="status-message">
            Current Player: <span className="current-player">{isXTurn ? "❌" : "⭕"}</span>
          </div>
        )}
      </div>

      <div className="board-container">
        <div className="board">
          {state.map((value, index) => (
            <Square 
              key={index}
              index={index}
              onClick={() => handleClick(index)} 
              value={value}
              isWinning={winningLine.includes(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Board;