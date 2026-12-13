import { useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { RotateCcw, ShieldAlert, Undo2 } from 'lucide-react';
import { getBestChessMove } from '../../utils/chessEngine';

const PIECE_GLYPHS = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

const LEVELS = [
  { id: 'easy', label: 'Lv 1 · Casual', desc: 'Relaxed play' },
  { id: 'medium', label: 'Lv 2 · Tactical', desc: 'Punishes blunders' },
  { id: 'god', label: 'Lv 3 · God Level', desc: 'Near-unbeatable AI' },
];

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export default function ChessGame() {
  const chessRef = useRef(new Chess());
  const [, setTick] = useState(0);
  const [level, setLevel] = useState('god');
  const [selected, setSelected] = useState(null);
  const [thinking, setThinking] = useState(false);
  const [lastMove, setLastMove] = useState(null);

  const chess = chessRef.current;
  const board = chess.board();
  const history = chess.history();

  const legalTargets = useMemo(() => {
    if (!selected) return new Set();
    const moves = chess.moves({ square: selected, verbose: true });
    return new Set(moves.map((m) => m.to));
  }, [selected, chess.fen()]);

  const forceUpdate = () => setTick((t) => t + 1);

  const resetGame = (newLevel = level) => {
    chessRef.current = new Chess();
    setLevel(newLevel);
    setSelected(null);
    setLastMove(null);
    setThinking(false);
    forceUpdate();
  };

  const undoMove = () => {
    if (thinking) return;
    chess.undo(); // undo AI
    chess.undo(); // undo Player
    setSelected(null);
    setLastMove(null);
    forceUpdate();
  };

  const triggerAiMove = (currentLevel) => {
    if (chess.isGameOver()) return;
    setThinking(true);
    setTimeout(() => {
      const aiMove = getBestChessMove(chess, currentLevel);
      if (aiMove) {
        const res = chess.move(aiMove);
        if (res) setLastMove({ from: res.from, to: res.to });
      }
      setThinking(false);
      forceUpdate();
    }, 90);
  };

  const handleSquareClick = (sq) => {
    if (thinking || chess.isGameOver() || chess.turn() !== 'w') return;

    if (selected && legalTargets.has(sq)) {
      const move = chess.move({ from: selected, to: sq, promotion: 'q' });
      if (move) {
        setLastMove({ from: move.from, to: move.to });
        setSelected(null);
        forceUpdate();
        triggerAiMove(level);
        return;
      }
    }

    const piece = chess.get(sq);
    if (piece && piece.color === 'w') {
      setSelected(selected === sq ? null : sq);
    } else {
      setSelected(null);
    }
  };

  const statusText = useMemo(() => {
    if (chess.isCheckmate()) {
      return chess.turn() === 'w' ? 'Checkmate — AI Wins!' : 'Checkmate — You Win! 🏆';
    }
    if (chess.isStalemate()) return 'Draw by Stalemate';
    if (chess.isThreefoldRepetition()) return 'Draw by Repetition';
    if (chess.isDraw()) return 'Game Drawn';
    if (thinking) return level === 'god' ? 'God AI calculating...' : 'AI thinking...';
    if (chess.inCheck()) return 'Check! Your move (White)';
    return 'Your move (White)';
  }, [chess.fen(), thinking, level]);

  return (
    <div className="space-y-6">
      {/* Level Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((lv) => {
            const active = level === lv.id;
            return (
              <button
                key={lv.id}
                onClick={() => resetGame(lv.id)}
                style={
                  active
                    ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
                    : undefined
                }
                className={`px-3.5 py-2 rounded-xl border text-xs font-mono transition ${
                  active ? 'font-semibold shadow-md' : 'theme-card theme-muted hover:opacity-100'
                }`}
              >
                {lv.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={undoMove}
            disabled={thinking || history.length < 2}
            className="px-3.5 py-2 rounded-xl theme-card text-xs font-mono theme-muted hover:opacity-100 disabled:opacity-40 flex items-center gap-1.5 transition"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Undo</span>
          </button>
          <button
            onClick={() => resetGame(level)}
            className="px-3.5 py-2 rounded-xl theme-card text-xs font-mono theme-muted hover:opacity-100 flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chessboard */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[340px] sm:max-w-[420px] aspect-square rounded-2xl overflow-hidden border-2 theme-border shadow-xl grid grid-cols-8 grid-rows-8 select-none">
            {RANKS.map((rank, rIdx) =>
              FILES.map((file, cIdx) => {
                const sq = `${file}${rank}`;
                const isLight = (rIdx + cIdx) % 2 === 0;
                const piece = board[rIdx][cIdx];
                const isSelected = selected === sq;
                const isTarget = legalTargets.has(sq);
                const isLast = lastMove && (lastMove.from === sq || lastMove.to === sq);
                const isKingInCheck =
                  chess.inCheck() && piece && piece.type === 'k' && piece.color === chess.turn();

                return (
                  <button
                    key={sq}
                    onClick={() => handleSquareClick(sq)}
                    className={`relative flex items-center justify-center text-xl sm:text-3xl transition-colors ${
                      isKingInCheck
                        ? 'bg-rose-500/80'
                        : isSelected
                        ? 'bg-amber-400/70'
                        : isLast
                        ? isLight
                          ? 'bg-sky-200'
                          : 'bg-[#2563EB]'
                        : isLight
                        ? 'bg-[#E2E8F0]'
                        : 'bg-[#1E3A8A]'
                    }`}
                  >
                    {isTarget && !piece && (
                      <span className="w-3 h-3 rounded-full bg-black/30" />
                    )}
                    {isTarget && piece && (
                      <span className="absolute inset-1 rounded-full border-2 border-amber-400 pointer-events-none" />
                    )}
                    {piece && (
                      <span
                        className={`leading-none ${
                          piece.color === 'w'
                            ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                            : 'text-[#0B1221] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]'
                        }`}
                      >
                        {PIECE_GLYPHS[`${piece.color}${piece.type}`]}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Status & Move Log */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl theme-card space-y-2">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="theme-muted uppercase">Status</span>
              {level === 'god' && (
                <span className="inline-flex items-center gap-1 text-rose-500 dark:text-rose-400 font-semibold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  GOD MODE
                </span>
              )}
            </div>
            <div className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {statusText}
            </div>
          </div>

          <div className="p-4 rounded-2xl theme-card space-y-2">
            <div className="font-mono text-xs uppercase theme-muted">Move History</div>
            <div className="h-48 overflow-y-auto font-mono text-xs theme-muted space-y-1 pr-1">
              {history.length === 0 ? (
                <p className="opacity-60">Make your opening move as White (e.g., e4 or d4).</p>
              ) : (
                Array.from({ length: Math.ceil(history.length / 2) }).map((_, i) => (
                  <div key={i} className="flex gap-3 py-0.5 border-b theme-border">
                    <span className="w-6 opacity-60">{i + 1}.</span>
                    <span className="w-16 text-slate-900 dark:text-white">{history[i * 2]}</span>
                    <span className="w-16">{history[i * 2 + 1] || ''}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
