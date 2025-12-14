"use client";

import { useState } from "react";

type Player = "X" | "O" | null;

export default function TicTacToePage() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player | "Draw" | null>(null);

  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (newBoard: Player[]) => {
    for (const pattern of winningPatterns) {
      const [a, b, c] = pattern;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }

    if (newBoard.every((cell) => cell !== null)) {
      return "Draw";
    }

    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;

    const gameResult = checkWinner(newBoard);

    setBoard(newBoard);
    setWinner(gameResult);
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="w-[360px] p-6 rounded-2xl bg-slate-900/70 shadow-xl border border-slate-700">
        <h1 className="text-3xl font-bold text-center mb-4 tracking-wide">
          Tic Tac Toe
        </h1>

        {/* Status */}
        <div className="text-center mb-6">
          {winner ? (
            <span className="text-xl font-semibold text-emerald-400">
              {winner === "Draw" ? "It's a Draw 🤝" : `Winner: ${winner} 🎉`}
            </span>
          ) : (
            <span className="text-lg text-slate-300">
              Turn: <span className="font-bold">{currentPlayer}</span>
            </span>
          )}
        </div>

        {/* Board */}
        <div className="grid grid-cols-3 gap-3">
          {board.map((cell, idx) => (
            <button
              key={idx}
              onClick={() => handleClick(idx)}
              className={`
                h-24 w-24 rounded-xl text-4xl font-bold
                flex items-center justify-center
                transition-all duration-200
                ${
                  cell
                    ? "bg-slate-700 cursor-not-allowed"
                    : "bg-slate-800 hover:bg-slate-700"
                }
                ${cell === "X" ? "text-sky-400" : ""}
                ${cell === "O" ? "text-pink-400" : ""}
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={resetGame}
            className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition"
          >
            Restart Game
          </button>
        </div>
      </div>
    </div>
  );
}
