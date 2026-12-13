import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const LEVELS = [
  { id: 'easy', label: 'Lv 1 · Casual' },
  { id: 'medium', label: 'Lv 2 · Tactical' },
  { id: 'god', label: 'Lv 3 · God Level' },
];

const checkWinner = (b) => {
  for (const [a, c, d] of WIN_LINES) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  }
  return b.every(Boolean) ? 'DRAW' : null;
};

function minimax(b, depth, isMaximizing) {
  const res = checkWinner(b);
  if (res === 'O') return 10 - depth;
  if (res === 'X') return depth - 10;
  if (res === 'DRAW') return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === null) {
        b[i] = 'O';
        best = Math.max(best, minimax(b, depth + 1, false));
        b[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === null) {
        b[i] = 'X';
        best = Math.min(best, minimax(b, depth + 1, true));
        b[i] = null;
      }
    }
    return best;
  }
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [level, setLevel] = useState('god');
  const [scores, setScores] = useState({ you: 0, draws: 0, bot: 0 });
  const result = checkWinner(board);

  const pickBotMove = (b, currentLevel) => {
    const empty = b.map((v, i) => (v === null ? i : null)).filter((v) => v !== null);
    if (empty.length === 0) return undefined;

    // Level 1: Casual (pure random)
    if (currentLevel === 'easy') {
      return empty[Math.floor(Math.random() * empty.length)];
    }

    // Level 2: Tactical (win or block immediate threat, otherwise random)
    if (currentLevel === 'medium') {
      for (const i of empty) {
        const copy = [...b];
        copy[i] = 'O';
        if (checkWinner(copy) === 'O') return i;
      }
      for (const i of empty) {
        const copy = [...b];
        copy[i] = 'X';
        if (checkWinner(copy) === 'X') return i;
      }
      return empty[Math.floor(Math.random() * empty.length)];
    }

    // Level 3: God Level (Full Minimax — mathematically unbeatable)
    let bestScore = -Infinity;
    let bestMove = empty[0];
    for (const i of empty) {
      const copy = [...b];
      copy[i] = 'O';
      const score = minimax(copy, 0, false);
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
    return bestMove;
  };

  const handleClick = (idx) => {
    if (board[idx] || result) return;
    const next = [...board];
    next[idx] = 'X';

    const r1 = checkWinner(next);
    if (r1) {
      setBoard(next);
      setScores((s) => ({
        ...s,
        you: r1 === 'X' ? s.you + 1 : s.you,
        draws: r1 === 'DRAW' ? s.draws + 1 : s.draws,
      }));
      return;
    }

    const botIdx = pickBotMove(next, level);
    if (botIdx !== undefined) next[botIdx] = 'O';

    const r2 = checkWinner(next);
    setBoard(next);
    if (r2) {
      setScores((s) => ({
        ...s,
        bot: r2 === 'O' ? s.bot + 1 : s.bot,
        draws: r2 === 'DRAW' ? s.draws + 1 : s.draws,
      }));
    }
  };

  const switchLevel = (newLevel) => {
    setLevel(newLevel);
    setBoard(Array(9).fill(null));
  };

  return (
    <div className="flex flex-col items-center space-y-5">
      {/* Level Selector */}
      <div className="flex flex-wrap justify-center gap-2">
        {LEVELS.map((lv) => {
          const active = level === lv.id;
          return (
            <button
              key={lv.id}
              onClick={() => switchLevel(lv.id)}
              style={
                active
                  ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
                  : undefined
              }
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-mono transition ${
                active ? 'font-semibold shadow-md' : 'theme-card theme-muted hover:opacity-100'
              }`}
            >
              {lv.label}
            </button>
          );
        })}
      </div>

      {level === 'god' && (
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-rose-500 dark:text-rose-400">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Minimax AI active — mathematically unbeatable</span>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3 font-mono text-xs">
        <div className="px-4 py-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-600 dark:text-cyan-300">
          YOU (X): <strong>{scores.you}</strong>
        </div>
        <div className="px-4 py-2 rounded-xl theme-card theme-muted">
          DRAWS: <strong>{scores.draws}</strong>
        </div>
        <div className="px-4 py-2 rounded-xl theme-accent-soft border theme-border">
          BOT (O): <strong>{scores.bot}</strong>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 w-64 sm:w-72">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            className={`aspect-square rounded-2xl text-3xl font-display font-bold flex items-center justify-center border transition-all ${
              cell === 'X'
                ? 'bg-sky-500/15 border-sky-500/50 text-sky-600 dark:text-cyan-300'
                : cell === 'O'
                ? 'theme-accent-soft border-[var(--accent)]'
                : 'theme-card hover:border-[var(--accent)]'
            }`}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {result && (
          <span className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            {result === 'X' ? 'You Win! 🏆' : result === 'O' ? 'Bot Wins! 🤖' : "It's a Draw! 🤝"}
          </span>
        )}
        <button
          onClick={() => setBoard(Array(9).fill(null))}
          className="px-5 py-2 rounded-xl theme-card hover:border-[var(--accent)] text-xs font-mono text-slate-900 dark:text-white transition"
        >
          New Round
        </button>
      </div>
    </div>
  );
}
