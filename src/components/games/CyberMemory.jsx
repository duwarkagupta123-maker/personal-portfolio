import { useState } from 'react';

const MEMORY_ICONS = ['⚡', '🚀', '🎮', '🧠', '🔥', '💎', '👾', '🛡️'];

const createDeck = () =>
  [...MEMORY_ICONS, ...MEMORY_ICONS]
    .sort(() => Math.random() - 0.5)
    .map((icon, idx) => ({ id: idx, icon, matched: false }));

export default function CyberMemory() {
  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [bestMoves, setBestMoves] = useState(() => Number(localStorage.getItem('dg_memory_best') || 0));
  const [locked, setLocked] = useState(false);

  const won = cards.every((c) => c.matched);

  const restart = () => {
    setCards(createDeck());
    setFlipped([]);
    setMoves(0);
    setLocked(false);
  };

  const handleFlip = (index) => {
    if (locked || flipped.includes(index) || cards[index].matched) return;

    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setLocked(true);

      const [first, second] = nextFlipped;
      if (cards[first].icon === cards[second].icon) {
        const updated = cards.map((c, idx) =>
          idx === first || idx === second ? { ...c, matched: true } : c
        );
        setCards(updated);
        setFlipped([]);
        setLocked(false);

        if (updated.every((c) => c.matched) && (bestMoves === 0 || nextMoves < bestMoves)) {
          setBestMoves(nextMoves);
          localStorage.setItem('dg_memory_best', String(nextMoves));
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-3">
          <div className="px-4 py-2 rounded-xl theme-card font-mono text-xs">
            MOVES: <span className="text-sky-600 dark:text-cyan-400 font-bold text-sm ml-1">{moves}</span>
          </div>
          <div className="px-4 py-2 rounded-xl theme-card font-mono text-xs">
            BEST: <span className="text-emerald-600 dark:text-lime-400 font-bold text-sm ml-1">{bestMoves || '—'}</span>
          </div>
        </div>
        <button
          onClick={restart}
          className="px-4 py-2 rounded-xl bg-[#6366F1]/15 hover:bg-[#6366F1]/25 border border-[#6366F1]/30 text-[#4F46E5] dark:text-[#818CF8] text-xs font-mono font-semibold transition"
        >
          Shuffle &amp; Reset
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {cards.map((card, idx) => {
          const isOpen = flipped.includes(idx) || card.matched;
          return (
            <button
              key={card.id}
              onClick={() => handleFlip(idx)}
              className={`aspect-square rounded-2xl text-2xl sm:text-3xl flex items-center justify-center font-bold transition-all duration-300 border ${
                card.matched
                  ? 'bg-emerald-500/15 border-emerald-500/50 scale-95 shadow-inner'
                  : isOpen
                  ? 'bg-[#6366F1]/25 border-[#6366F1] scale-105 shadow-lg'
                  : 'theme-card hover:border-[#6366F1]'
              }`}
            >
              {isOpen ? card.icon : <span className="theme-muted font-mono text-sm">?</span>}
            </button>
          );
        })}
      </div>

      {won && (
        <div className="text-center p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-sm">
          GG! Cleared all 8 pairs in <span className="font-bold">{moves}</span> moves!
        </div>
      )}
    </div>
  );
}
