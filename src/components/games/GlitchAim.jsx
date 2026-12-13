import { useRef, useState } from 'react';

const TOTAL_TARGETS = 10;

export default function GlitchAim() {
  const [phase, setPhase] = useState('idle'); // idle | playing | done
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [hits, setHits] = useState(0);
  const [times, setTimes] = useState([]);
  const [bestAvg, setBestAvg] = useState(() => Number(localStorage.getItem('dg_aim_best') || 0));
  const spawnTimeRef = useRef(0);

  const nextTarget = () => {
    setTargetPos({
      x: Math.floor(Math.random() * 76) + 12,
      y: Math.floor(Math.random() * 72) + 14,
    });
    spawnTimeRef.current = performance.now();
  };

  const start = () => {
    setHits(0);
    setTimes([]);
    setPhase('playing');
    nextTarget();
  };

  const hitTarget = () => {
    const dt = Math.round(performance.now() - spawnTimeRef.current);
    const updated = [...times, dt];
    setTimes(updated);
    const nextHits = hits + 1;
    setHits(nextHits);

    if (nextHits >= TOTAL_TARGETS) {
      setPhase('done');
      const avg = Math.round(updated.reduce((a, b) => a + b, 0) / updated.length);
      if (bestAvg === 0 || avg < bestAvg) {
        setBestAvg(avg);
        localStorage.setItem('dg_aim_best', String(avg));
      }
    } else {
      nextTarget();
    }
  };

  const avgMs = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
  const getRank = (ms) => {
    if (ms < 320) return { label: 'Radiant Aim 🔥', color: 'text-lime-400' };
    if (ms < 430) return { label: 'Cracked ⚡', color: 'text-cyan-400' };
    if (ms < 580) return { label: 'Solid Aim 🎯', color: 'text-violet-400' };
    return { label: 'Need Caffeine ☕', color: 'text-amber-400' };
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2.5 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-lg theme-card">
            TARGETS: <strong className="text-sky-600 dark:text-cyan-400">{hits}/{TOTAL_TARGETS}</strong>
          </span>
          <span className="px-3 py-1.5 rounded-lg theme-card">
            AVG: <strong className="text-[#4F46E5] dark:text-[#818CF8]">{avgMs ? `${avgMs}ms` : '—'}</strong>
          </span>
          <span className="px-3 py-1.5 rounded-lg theme-card">
            BEST AVG: <strong className="text-emerald-600 dark:text-lime-400">{bestAvg ? `${bestAvg}ms` : '—'}</strong>
          </span>
        </div>
        {phase === 'playing' && (
          <button onClick={start} className="text-xs font-mono theme-muted hover:text-[#6366F1]">
            Restart
          </button>
        )}
      </div>

      <div className="relative h-72 sm:h-80 w-full rounded-2xl bg-[#090B12] border border-violet-500/30 arcade-canvas overflow-hidden select-none">
        {phase === 'playing' ? (
          <button
            onClick={hitTarget}
            style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 border-2 border-white shadow-[0_0_20px_rgba(34,211,238,0.7)] hover:scale-110 active:scale-90 transition-transform cursor-crosshair flex items-center justify-center"
            aria-label="Hit target"
          >
            <span className="w-3 h-3 rounded-full bg-white" />
          </button>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            {phase === 'done' ? (
              <>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-1">
                  Session Complete
                </p>
                <h4 className={`font-display text-3xl font-bold mb-1 ${getRank(avgMs).color}`}>
                  {getRank(avgMs).label}
                </h4>
                <p className="text-sm text-zinc-300 font-mono mb-5">
                  Average: {avgMs}ms · Fastest: {Math.min(...times)}ms
                </p>
              </>
            ) : (
              <>
                <h4 className="font-display text-2xl font-bold text-white mb-2">Glitch Aim Trainer</h4>
                <p className="text-sm text-zinc-400 max-w-sm mb-5">
                  Click 10 glowing targets as fast as possible to test your Valorant-ready reaction speed.
                </p>
              </>
            )}
            <button
              onClick={start}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm hover:opacity-90 transition shadow-lg"
            >
              {phase === 'done' ? 'Run It Back' : 'Start Aim Test'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
