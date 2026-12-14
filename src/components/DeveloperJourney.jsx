import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EASE_EXPO } from './MotionPrimitives';

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'FRONTEND DEVELOPMENT',
    desc: 'Creating interactive and responsive web experiences.',
    tags: 'React · JavaScript · HTML · CSS',
    side: 'left',
    doodle: (
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 13 L6 20 L13 27" />
        <path d="M27 13 L34 20 L27 27" />
        <path d="M22 10 L18 30" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'BACKEND ENGINEERING',
    desc: 'Building application logic and connecting systems.',
    tags: 'Java · APIs · Backend Logic',
    side: 'right',
    doodle: (
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="8" width="26" height="9" rx="3" />
        <rect x="7" y="23" width="26" height="9" rx="3" />
        <circle cx="13" cy="12.5" r="1.3" fill="currentColor" />
        <circle cx="13" cy="27.5" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'DATABASE DESIGN',
    desc: 'Organizing data and designing efficient databases.',
    tags: 'MySQL · SQL · DBMS',
    side: 'left',
    doodle: (
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="20" cy="11" rx="11" ry="4.5" />
        <path d="M9 11 V29 C9 31.5 13.9 33.5 20 33.5 C26.1 33.5 31 31.5 31 29 V11" />
        <path d="M9 20 C9 22.5 13.9 24.5 20 24.5 C26.1 24.5 31 22.5 31 20" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'AI & AUTOMATION',
    desc: 'Exploring intelligent tools and automation workflows.',
    tags: 'AI · Automation · Experiments',
    side: 'right',
    doodle: (
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 5 L23.5 16.5 L35 20 L23.5 23.5 L20 35 L16.5 23.5 L5 20 L16.5 16.5 Z" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'PROBLEM SOLVING',
    desc: 'Turning complex problems into simple solutions.',
    tags: 'DSA · Algorithms · Logic',
    side: 'left',
    doodle: (
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <circle cx="28" cy="12" r="4" />
        <circle cx="20" cy="29" r="4" />
        <path d="M15.5 14 L18.5 25.5 M24.5 14 L21.5 25.5" />
      </svg>
    ),
  },
  {
    num: '06',
    title: 'BUILD & DEPLOY',
    desc: 'Turning ideas into working digital products.',
    tags: 'GitHub · Vercel · Projects',
    side: 'right',
    doodle: (
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 C27 11 29 19 25 28 L15 28 C11 19 13 11 20 6 Z" />
        <circle cx="20" cy="17" r="2.5" />
        <path d="M15 28 L11 33 M25 28 L29 33" />
      </svg>
    ),
  },
];

// Continuous hand-drawn looping scribble path for desktop center spine
const DESKTOP_SCRIBBLE_PATH =
  'M 130 15 C 210 75, 45 140, 130 205 C 215 270, 50 335, 130 405 C 210 475, 45 540, 130 610 C 215 680, 50 745, 130 815 C 210 885, 45 950, 130 1020 C 195 1075, 95 1135, 130 1185';

// Compact scribble path for mobile left spine
const MOBILE_SCRIBBLE_PATH =
  'M 24 10 C 42 75, 8 140, 24 205 C 42 270, 8 335, 24 405 C 42 475, 8 540, 24 610 C 42 680, 8 745, 24 815 C 42 885, 8 950, 24 1020 C 38 1085, 12 1140, 24 1190';

export default function DeveloperJourney() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="theme-card rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
        <div className="font-mono text-xs uppercase tracking-widest theme-accent">
          DUWARKA.DEV // WORKFLOW
        </div>
        <h3 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          THIS IS HOW I{' '}
          <span className="font-serif italic font-normal theme-accent">BUILD</span> THINGS.
        </h3>
        <p className="font-mono text-xs uppercase tracking-[0.25em] theme-muted pt-1">
          THINK · CODE · BUILD · SHIP
        </p>
      </div>

      {/* Timeline + Animated Scribble Path */}
      <div className="relative max-w-5xl mx-auto">
        {/* Desktop Center Scribble SVG */}
        <svg
          viewBox="0 0 260 1200"
          preserveAspectRatio="none"
          className="hidden md:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 h-full w-48 lg:w-60"
          aria-hidden="true"
        >
          {/* Faint remaining trail */}
          <path
            d={DESKTOP_SCRIBBLE_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.2"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Scroll-driven active scribble path */}
          <motion.path
            d={DESKTOP_SCRIBBLE_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="5"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        {/* Mobile Left Scribble SVG */}
        <svg
          viewBox="0 0 48 1200"
          preserveAspectRatio="none"
          className="md:hidden pointer-events-none absolute left-0 top-0 h-full w-10"
          aria-hidden="true"
        >
          <path
            d={MOBILE_SCRIBBLE_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.2"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <motion.path
            d={MOBILE_SCRIBBLE_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        {/* 6 Alternating Content Blocks */}
        <div className="space-y-8 md:space-y-12 relative z-10">
          {JOURNEY_STEPS.map((step, idx) => {
            const isLeft = step.side === 'left';
            return (
              <div
                key={step.num}
                className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-6 pl-12 md:pl-0"
              >
                {/* Left Column */}
                <div className={`md:col-span-5 ${isLeft ? 'md:text-right' : 'md:order-3 md:text-left'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -24 : 24, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.6, delay: idx * 0.04, ease: EASE_EXPO }}
                    className="p-5 sm:p-6 rounded-2xl border theme-border bg-white/60 dark:bg-[#0B1120]/65 backdrop-blur-md hover:border-[var(--accent)] transition-colors space-y-2"
                  >
                    <div className="font-mono text-xs font-bold theme-accent">
                      {step.num}. {step.title}
                    </div>
                    <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {step.desc}
                    </p>
                    <div className="font-mono text-[11px] theme-muted pt-1">
                      {step.tags}
                    </div>
                  </motion.div>
                </div>

                {/* Center Doodle Node */}
                <div className="hidden md:flex md:col-span-2 md:order-2 justify-center">
                  <motion.div
                    initial={{ scale: 0.6, rotate: -18, opacity: 0 }}
                    whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                    className="w-14 h-14 rounded-2xl theme-accent-bg flex items-center justify-center shadow-lg"
                  >
                    {step.doodle}
                  </motion.div>
                </div>

                {/* Spacer Column */}
                <div className={`hidden md:block md:col-span-5 ${isLeft ? 'md:order-3' : 'md:order-1'}`} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
