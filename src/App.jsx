import { useMemo, useState } from "react";
import Board from "./components/Board";
import Status from "./components/Status";
import Snowfall from "react-snowfall";
import XmasTree from "react-xmas-tree/react";
import "./App.css";
function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a]; // "X" or "O"
    }
  }

  return null;
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);
  const bulbs = useMemo(
    () => ["#f97316", "#f43f5e", "#38bdf8", "#facc15", "#22c55e", "#a855f7", "#f59e0b", "#ec4899"],
    []
  );

  function handleSquareClick(index) {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";

    setBoard(newBoard);
    setIsXNext(!isXNext);
  }

    return (
      <div className={`holiday-bg relative min-h-screen overflow-hidden ${isDarkMode ? "dark-mode" : ""}`}>
        <div className="holiday-overlay" aria-hidden="true" />
        <Snowfall snowflakeCount={150} color="#ffffff" />

        <div className="festive-lights" aria-hidden="true">
          {bulbs.map((color, index) => (
            <span key={`${color}-${index}`} style={{ color, animationDelay: `${index * 0.12}s` }} />
          ))}
        </div>

        <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 lg:py-14">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <span className="holiday-badge">Holiday edition</span>
              <h1 className="text-4xl font-semibold text-white drop-shadow-sm sm:text-5xl">Tic Tac Noel</h1>
              <p className="max-w-xl text-sm text-white/80 sm:text-base">
                Cozy up with a festive round of tic tac toe. X is evergreen, O is snowflake.
              </p>
            </div>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="glass-button"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? "Light" : "Dark"} mode
            </button>
          </header>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <section className="frosted-card space-y-6 p-6 sm:p-8">
              <div className="candy-divider" aria-hidden="true" />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="status-chip">
                  <Status winner={winner} isDraw={isDraw} isXNext={isXNext} />
                </div>
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-white/70">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
                  X evergreen
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-rose-300" aria-hidden="true" />
                  O snowflake
                </div>
              </div>

              <div className="board-shell">
                <Board board={board} onSquareClick={handleSquareClick} />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  className="primary-button"
                  onClick={() => {
                    setBoard(Array(9).fill(null));
                    setIsXNext(true);
                  }}
                >
                  Reset game
                </button>
                <p className="text-xs text-white/70 sm:text-sm">
                  Pro tip: take the center first for a faster checkmate under the mistletoe.
                </p>
              </div>
            </section>

            <aside className="frosted-card space-y-5 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Tree lounge</h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-100/80">Make a wish</span>
              </div>

              <div className="tree-wrap">
              </div>

              <ul className="space-y-2 text-sm text-white/85">
                <li>• Gather a friend for best-of-3 snowball matches.</li>
                <li>• Swap first player each round to keep things merry.</li>
                <li>• Toggle light/dark for cozy firelight or snowy night vibes.</li>
              </ul>
            </aside>
          </div>
        </main>
      </div>
    );
}

export default App;
