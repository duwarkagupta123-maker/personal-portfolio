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
        }, 280);
      }
    }, 20);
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
      transition={{ duration: 0.75, ease: EASE_EXPO }}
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
  const [step, setStep] = useState(0);
  const steps = ['Syncing GitHub repositories...', 'Restoring theme & arcade scores...', 'Ready.'];

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 650);
    const t2 = setTimeout(() => setStep(2), 1300);
    const t3 = setTimeout(onComplete, 1850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.55, ease: EASE_EXPO }}
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
    >
      <div className="theme-card rounded-3xl p-8 sm:p-10 max-w-md w-full text-center space-y-5 shadow-2xl">
        <div className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest theme-accent">
          <span style={{ backgroundColor: 'var(--accent)' }} className="w-2 h-2 rounded-full animate-ping" />
          <span>Session Refresh</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          Welcome back to{' '}
          <span className="font-serif italic font-normal theme-accent">Duwarka.dev</span>
        </h2>

        <motion.p
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs theme-muted"
        >
          {steps[step]}
        </motion.p>

        <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
          <motion.div
            initial={{ width: '10%' }}
            animate={{ width: step === 0 ? '40%' : step === 1 ? '80%' : '100%' }}
            transition={{ duration: 0.45, ease: EASE_EXPO }}
            style={{ backgroundColor: 'var(--accent)' }}
            className="h-full rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}

