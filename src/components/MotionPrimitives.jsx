import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion';

export const EASE_EXPO = [0.16, 1, 0.3, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{ scaleX, backgroundColor: 'var(--accent)' }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 pointer-events-none"
    />
  );
}

export function CustomCursor() {
  const [cursorText, setCursorText] = useState('');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 450, damping: 32 });
  const smoothY = useSpring(mouseY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target.closest('[data-cursor]');
      setCursorText(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50 hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: cursorText ? 70 : 14,
          height: cursorText ? 70 : 14,
        }}
        style={{
          backgroundColor: 'var(--accent)',
          color: 'var(--accent-contrast)',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 26 }}
        className="rounded-full flex items-center justify-center shadow-lg"
      >
        {cursorText && (
          <span className="font-mono text-[10px] font-semibold tracking-widest uppercase">
            {cursorText}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

export function Magnetic({ children, className = '', strength = 0.25 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function MaskedReveal({ children, delay = 0, className = '', immediate = false }) {
  if (immediate) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.72, delay, ease: EASE_EXPO }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.72, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const WELCOME_TAGLINE = 'Turning curiosity & clean code into interactive experiences.';

export function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const total = 100;
    const interval = setInterval(() => {
      frame += 1;
      setCount(frame);
      if (frame >= total) {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem('dg_session_loaded', 'true');
          onComplete();
        }, 180);
      }
    }, 11);
    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem('dg_session_loaded', 'true');
    onComplete();
  };

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.55, ease: EASE_EXPO }}
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-12"
    >
      <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest theme-muted">
        <span>Portfolio // 2026</span>
        <button
          onClick={handleSkip}
          className="px-3 py-1 rounded-full border theme-border hover:opacity-100 transition"
        >
          Skip →
        </button>
      </div>

      <div className="max-w-3xl space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          className="font-mono text-xs uppercase tracking-widest theme-accent"
        >
          Welcome to the workspace of
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: EASE_EXPO }}
          className="font-display text-4xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none"
        >
          DUWARKA <span className="font-serif italic font-normal theme-accent">Gupta</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_EXPO }}
          className="font-serif italic text-xl sm:text-3xl theme-muted pt-2"
        >
          “{WELCOME_TAGLINE}”
        </motion.p>
      </div>

      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-widest theme-muted">
            First Visit · Preparing Experience
          </span>
          <div className="font-display text-4xl sm:text-6xl font-bold tracking-tighter tabular-nums">
            {String(count).padStart(2, '0')}
            <span className="theme-accent">%</span>
          </div>
        </div>
        <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
          <motion.div
            style={{ width: `${count}%`, backgroundColor: 'var(--accent)' }}
            className="h-full rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

export function RefreshLoader({ onComplete }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 1500);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.55, ease: EASE_EXPO }}
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 sm:p-10"
    >
      <div className="w-full flex items-center justify-between font-mono text-xs uppercase tracking-widest theme-muted">
        <span>DUWARKA.DEV</span>
        <span>REFRESHING</span>
      </div>

      <div className="flex flex-col items-center text-center space-y-5">
        {/* Animated SVG Ring around Brand Logo */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="var(--border)"
              strokeWidth="3"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.25, ease: EASE_EXPO }}
            />
          </svg>
          <img
            src="./logo.png"
            alt="Duwarka"
            className="w-14 h-14 rounded-full object-cover shadow-md"
          />
        </div>

        <div className="space-y-1.5">
          <div className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Back in the{' '}
            <span className="font-serif italic font-normal text-[#0145F2] dark:text-[#60A5FA]">
              workspace.
            </span>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-600 dark:text-slate-300">
            THINK · CODE · BUILD · SHIP
          </p>
        </div>
      </div>

      {/* Bottom Sleek Progress Line */}
      <div className="w-full max-w-xs h-[2px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.35, ease: EASE_EXPO }}
          style={{ backgroundColor: 'var(--accent)', transformOrigin: 'left' }}
          className="w-full h-full"
        />
      </div>
    </motion.div>
  );
}

