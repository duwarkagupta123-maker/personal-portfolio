import { useCallback, useEffect, useRef, useState } from 'react';

const GRID = 18;
const CELL = 18;
const SIZE = GRID * CELL;

export default function NeonSnake() {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => Number(localStorage.getItem('dg_snake_best') || 0));
  const [status, setStatus] = useState('idle'); // idle | playing | paused | over
  const [speed, setSpeed] = useState(125);

  const snakeRef = useRef([
    { x: 9, y: 9 },
    { x: 8, y: 9 },
    { x: 7, y: 9 },
  ]);
  const dirRef = useRef({ x: 1, y: 0 });
  const nextDirRef = useRef({ x: 1, y: 0 });
  const foodRef = useRef({ x: 13, y: 9 });
  const scoreRef = useRef(0);

  const spawnFood = (snake) => {
    let pos;
    do {
      pos = {
        x: Math.floor(Math.random() * GRID),
        y: Math.floor(Math.random() * GRID),
      };
    } while (snake.some((s) => s.x === pos.x && s.y === pos.y));
    return pos;
  };

  const resetGame = useCallback(() => {
    const initSnake = [
      { x: 9, y: 9 },
      { x: 8, y: 9 },
      { x: 7, y: 9 },
    ];
    snakeRef.current = initSnake;
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    foodRef.current = spawnFood(initSnake);
    scoreRef.current = 0;
    setScore(0);
    setStatus('playing');
  }, []);

  const changeDir = useCallback((nx, ny) => {
    const cur = dirRef.current;
    if (cur.x + nx === 0 && cur.y + ny === 0) return;
    nextDirRef.current = { x: nx, y: ny };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (status !== 'playing' && status !== 'paused') return;
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        e.preventDefault();
      }
      if (key === 'arrowup' || key === 'w') changeDir(0, -1);
      else if (key === 'arrowdown' || key === 's') changeDir(0, 1);
      else if (key === 'arrowleft' || key === 'a') changeDir(-1, 0);
      else if (key === 'arrowright' || key === 'd') changeDir(1, 0);
      else if (key === ' ') setStatus((st) => (st === 'playing' ? 'paused' : 'playing'));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [status, changeDir]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      ctx.fillStyle = '#090B12';
      ctx.fillRect(0, 0, SIZE, SIZE);

      ctx.strokeStyle = 'rgba(139, 92, 246, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= GRID; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL, 0);
        ctx.lineTo(i * CELL, SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * CELL);
        ctx.lineTo(SIZE, i * CELL);
        ctx.stroke();
      }

      const f = foodRef.current;
      ctx.save();
      ctx.fillStyle = '#A3E635';
      ctx.shadowColor = '#A3E635';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(f.x * CELL + CELL / 2, f.y * CELL + CELL / 2, CELL * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      snakeRef.current.forEach((seg, idx) => {
        const isHead = idx === 0;
        ctx.save();
        ctx.fillStyle = isHead ? '#22D3EE' : '#8B5CF6';
        if (isHead) {
          ctx.shadowColor = '#22D3EE';
          ctx.shadowBlur = 12;
        }
        const pad = isHead ? 1.5 : 2.5;
        ctx.beginPath();
        ctx.roundRect(seg.x * CELL + pad, seg.y * CELL + pad, CELL - pad * 2, CELL - pad * 2, 5);
        ctx.fill();
        ctx.restore();
      });
    };

    draw();
    if (status !== 'playing') return;

    const timer = setInterval(() => {
      dirRef.current = nextDirRef.current;
      const head = snakeRef.current[0];
      const next = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };

      const hitWall = next.x < 0 || next.x >= GRID || next.y < 0 || next.y >= GRID;
      const hitSelf = snakeRef.current.some((s) => s.x === next.x && s.y === next.y);
      if (hitWall || hitSelf) {
        setStatus('over');
        if (scoreRef.current > highScore) {
          setHighScore(scoreRef.current);
          localStorage.setItem('dg_snake_best', String(scoreRef.current));
        }
        return;
      }

      const newSnake = [next, ...snakeRef.current];
      if (next.x === foodRef.current.x && next.y === foodRef.current.y) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        if (scoreRef.current > highScore) {
          setHighScore(scoreRef.current);
          localStorage.setItem('dg_snake_best', String(scoreRef.current));
        }
        foodRef.current = spawnFood(newSnake);
      } else {
        newSnake.pop();
      }

      snakeRef.current = newSnake;
      draw();
    }, speed);

    return () => clearInterval(timer);
  }, [status, speed, highScore]);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8 justify-between">
      <div className="relative w-full max-w-[324px] mx-auto">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="w-full aspect-square rounded-2xl border border-violet-500/30 arcade-canvas"
        />
        {status !== 'playing' && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-6 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
              {status === 'over' ? 'Game Over' : status === 'paused' ? 'Paused' : 'Ready to Play'}
            </p>
            <h4 className="font-display text-2xl font-bold text-white mb-4">
              {status === 'over' ? `Final Score: ${score}` : 'Neon Snake'}
            </h4>
            <button
              onClick={status === 'paused' ? () => setStatus('playing') : resetGame}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-sm hover:opacity-90 transition shadow-lg shadow-violet-500/25"
            >
              {status === 'over' ? 'Play Again' : status === 'paused' ? 'Resume' : 'Start Game'}
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 w-full space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl theme-card">
            <div className="text-xs font-mono theme-muted">SCORE</div>
            <div className="text-2xl font-display font-bold text-sky-600 dark:text-cyan-400 mt-1">{score}</div>
          </div>
          <div className="p-4 rounded-xl theme-card">
            <div className="text-xs font-mono theme-muted">HIGH SCORE</div>
            <div className="text-2xl font-display font-bold text-emerald-600 dark:text-lime-400 mt-1">{highScore}</div>
          </div>
        </div>

        <div>
          <div className="text-xs font-mono theme-muted mb-2">SPEED MODE</div>
          <div className="flex gap-2">
            {[
              { label: 'Chill', val: 160 },
              { label: 'Normal', val: 125 },
              { label: 'Turbo', val: 80 },
            ].map((m) => (
              <button
                key={m.label}
                onClick={() => setSpeed(m.val)}
                className={`flex-1 py-2 rounded-lg text-xs font-mono font-medium border transition ${
                  speed === m.val
                    ? 'bg-[#6366F1] border-[#6366F1] text-white'
                    : 'theme-card theme-muted hover:border-[#6366F1]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-1.5 pt-2">
          <button
            onClick={() => changeDir(0, -1)}
            className="w-11 h-10 rounded-lg theme-card hover:border-[#6366F1] text-slate-900 dark:text-white text-sm font-bold"
          >
            ↑
          </button>
          <div className="flex gap-1.5">
            <button
              onClick={() => changeDir(-1, 0)}
              className="w-11 h-10 rounded-lg theme-card hover:border-[#6366F1] text-slate-900 dark:text-white text-sm font-bold"
            >
              ←
            </button>
            <button
              onClick={() => changeDir(0, 1)}
              className="w-11 h-10 rounded-lg theme-card hover:border-[#6366F1] text-slate-900 dark:text-white text-sm font-bold"
            >
              ↓
            </button>
            <button
              onClick={() => changeDir(1, 0)}
              className="w-11 h-10 rounded-lg theme-card hover:border-[#6366F1] text-slate-900 dark:text-white text-sm font-bold"
            >
              →
            </button>
          </div>
        </div>

        <p className="text-xs theme-muted font-mono text-center">
          Use <strong className="text-slate-900 dark:text-white">WASD</strong> or{' '}
          <strong className="text-slate-900 dark:text-white">Arrow Keys</strong> ·{' '}
          <strong className="text-slate-900 dark:text-white">Space</strong> to pause
        </p>
      </div>
    </div>
  );
}
