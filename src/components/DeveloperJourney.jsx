import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { EASE_EXPO } from './MotionPrimitives';

const JOURNEY_STEPS = [
  {
    num: '01',
    line1: 'FRONTEND',
    line2: 'DEVELOPMENT',
    desc: 'Creating interactive and responsive web experiences.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    side: 'left',
    threshold: 0.06,
    doodle: (
      <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="7" width="36" height="28" rx="5" fill="var(--accent-soft)" />
        <path d="M16 17 L10 22 L16 27" />
        <path d="M28 17 L34 22 L28 27" />
        <path d="M24 15 L20 29" />
      </svg>
    ),
  },
  {
    num: '02',
    line1: 'BACKEND',
    line2: 'ENGINEERING',
    desc: 'Building application logic and connecting systems.',
    tags: ['Java', 'APIs', 'Express', 'Node.js'],
    side: 'right',
    threshold: 0.22,
    doodle: (
      <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="8" width="32" height="11" rx="4" fill="var(--accent-soft)" />
        <rect x="6" y="25" width="32" height="11" rx="4" fill="var(--accent-soft)" />
        <circle cx="13" cy="13.5" r="1.5" fill="currentColor" />
        <circle cx="13" cy="30.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    num: '03',
    line1: 'DATABASE',
    line2: 'DESIGN',
    desc: 'Organizing data and designing efficient databases.',
    tags: ['MySQL', 'SQL', 'DBMS'],
    side: 'left',
    threshold: 0.38,
    doodle: (
      <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="22" cy="11" rx="12" ry="5" fill="var(--accent-soft)" />
        <path d="M10 11 V32 C10 34.8 15.4 37 22 37 C28.6 37 34 34.8 34 32 V11" />
        <path d="M10 21.5 C10 24.3 15.4 26.5 22 26.5 C28.6 26.5 34 24.3 34 21.5" />
      </svg>
    ),
  },
  {
    num: '04',
    line1: 'AI &',
    line2: 'AUTOMATION',
    desc: 'Exploring intelligent tools and automation workflows.',
    tags: ['AI', 'Automation', 'Puppeteer'],
    side: 'right',
    threshold: 0.54,
    doodle: (
      <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 5 L26 18 L39 22 L26 26 L22 39 L18 26 L5 22 L18 18 Z" fill="var(--accent-soft)" />
      </svg>
    ),
  },
  {
    num: '05',
    line1: 'PROBLEM',
    line2: 'SOLVING',
    desc: 'Turning complex problems into simple solutions.',
    tags: ['DSA', 'Algorithms', 'LeetCode'],
    side: 'left',
    threshold: 0.7,
    doodle: (
      <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13" cy="13" r="5" fill="var(--accent-soft)" />
        <circle cx="31" cy="13" r="5" fill="var(--accent-soft)" />
        <circle cx="22" cy="32" r="5" fill="var(--accent-soft)" />
        <path d="M16.5 16.5 L20 27.5 M27.5 16.5 L24 27.5" />
      </svg>
    ),
  },
  {
    num: '06',
    line1: 'BUILD &',
    line2: 'DEPLOY',
    desc: 'Turning ideas into working digital products.',
    tags: ['GitHub', 'Vercel', 'Projects'],
    side: 'right',
    threshold: 0.86,
    doodle: (
      <svg viewBox="0 0 44 44" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 6 C30 12 32 21 27 31 L17 31 C12 21 14 12 22 6 Z" fill="var(--accent-soft)" />
        <circle cx="22" cy="19" r="3" />
        <path d="M17 31 L12 37 M27 31 L32 37" />
      </svg>
    ),
  },
];

// Thick sweeping S-curve ribbon (two26.studio style):
// Bends right around row 1, left around row 2, right around row 3, etc., cradling each step inside its inner pocket.
const RIBBON_PATH =
  'M 220 10 C 480 25, 690 70, 690 135 C 690 215, 110 230, 110 330 C 110 430, 690 430, 690 530 C 690 630, 110 630, 110 730 C 110 830, 690 830, 690 930 C 690 1030, 110 1030, 110 1115 C 110 1165, 360 1185, 520 1192';

export default function DeveloperJourney() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 72%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setProgress(latest);
  });

  return (
    <div ref={containerRef} className="py-10 sm:py-14 relative overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2.5 mb-12 px-4">
        <div className="font-mono text-xs uppercase tracking-[0.25em] theme-accent font-semibold">
          DUWARKA.DEV
        </div>
        <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.02]">
          THIS IS HOW I{' '}
          <span className="font-serif italic font-normal theme-accent">BUILD</span> THINGS.
        </h3>
        <p className="font-mono text-xs uppercase tracking-[0.3em] theme-muted pt-1">
          THINK. CODE. BUILD. SHIP.
        </p>
      </div>

      {/* S-Curve Ribbon + Pocket-Aligned Steps */}
      <div className="relative max-w-4xl mx-auto min-h-[1060px] sm:min-h-[1180px] flex flex-col justify-between py-6 px-4 sm:px-8">
        {/* Thick Sweeping Ribbon SVG */}
        <svg
          viewBox="0 0 800 1200"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
          aria-hidden="true"
        >
          {/* Lighter undrawn trail ahead */}
          <path
            d={RIBBON_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.2"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bold scroll-driven active ribbon */}
          <motion.path
            d={RIBBON_PATH}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.92"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        {/* 6 Steps Cradled Inside Each S-Curve Pocket */}
        <div className="relative z-10 space-y-12 sm:space-y-16 my-auto">
          {JOURNEY_STEPS.map((step) => {
            const isLeft = step.side === 'left';
            const reached = progress >= step.threshold;

            return (
              <div
                key={step.num}
                className={`flex ${isLeft ? 'justify-start' : 'justify-end'}`}
              >
                <motion.div
                  animate={{
                    opacity: reached ? 1 : 0.35,
                    y: reached ? 0 : 14,
                    scale: reached ? 1 : 0.97,
                  }}
                  transition={{ duration: 0.45, ease: EASE_EXPO }}
                  className={`w-[74%] sm:w-[58%] md:w-[52%] p-4 sm:p-5 rounded-2xl backdrop-blur-[6px] ${
                    isLeft ? 'text-left' : 'text-right'
                  }`}
                >
                  <div
                    className={`flex items-center gap-3 mb-2 ${
                      isLeft ? 'justify-start' : 'justify-end flex-row-reverse'
                    }`}
                  >
                    <motion.div
                      animate={
                        reached
                          ? {
                              rotate: isLeft ? [-6, -2, -6] : [6, 2, 6],
                              y: [0, -4, 0],
                              scale: 1.08,
                            }
                          : { rotate: 0, y: 0, scale: 0.82 }
                      }
                      whileHover={{ scale: 1.22, rotate: isLeft ? 10 : -10 }}
                      transition={
                        reached
                          ? {
                              y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
                              rotate: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                              scale: { type: 'spring', stiffness: 320, damping: 16 },
                            }
                          : { type: 'spring', stiffness: 300, damping: 20 }
                      }
                      className="theme-accent shrink-0 cursor-pointer"
                    >
                      {step.doodle}
                    </motion.div>
                    <span className="font-mono text-xs font-bold tracking-widest theme-accent">
                      {step.num} //
                    </span>
                  </div>

                  <motion.h4
                    animate={{ x: reached ? 0 : isLeft ? -10 : 10 }}
                    transition={{ duration: 0.4, ease: EASE_EXPO }}
                    className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-[0.98] text-slate-900 dark:text-white"
                  >
                    <span className="block">{step.line1}</span>
                    <span className="block theme-accent">{step.line2}</span>
                  </motion.h4>

                  <p className="text-xs sm:text-sm theme-muted leading-relaxed mt-2">
                    {step.desc}
                  </p>

                  <div
                    className={`flex flex-wrap gap-1.5 mt-2.5 ${
                      isLeft ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    {step.tags.map((tag, tIdx) => (
                      <motion.span
                        key={tag}
                        animate={{
                          opacity: reached ? 1 : 0.35,
                          scale: reached ? 1 : 0.88,
                          y: reached ? 0 : 6,
                        }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        transition={{
                          duration: 0.3,
                          delay: reached ? tIdx * 0.045 : 0,
                          ease: EASE_EXPO,
                        }}
                        className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono theme-accent-soft border theme-border cursor-default"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
