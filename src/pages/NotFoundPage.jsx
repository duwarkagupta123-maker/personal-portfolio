import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Code2, Compass, FolderGit2, Gamepad2, Terminal } from 'lucide-react';
import { LEETCODE_URL } from '../data/portfolioData';
import { EASE_EXPO, Magnetic } from '../components/MotionPrimitives';

export default function NotFoundPage({ invalidRoute, onGoHome, onGoProjects, onGoArcade }) {
  const quickPortals = [
    {
      label: 'Portfolio Home',
      desc: 'Back to the main workspace',
      icon: ArrowLeft,
      onClick: onGoHome,
    },
    {
      label: 'GitHub Projects',
      desc: 'Explore Risk-Umbrella & more',
      icon: FolderGit2,
      onClick: onGoProjects,
    },
    {
      label: 'Play Arcade',
      desc: '4 interactive browser games',
      icon: Gamepad2,
      onClick: onGoArcade,
    },
    {
      label: 'LeetCode Profile',
      desc: '@duwarkagupta',
      icon: Code2,
      href: LEETCODE_URL,
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE_EXPO }}
      className="min-h-[86vh] pt-28 pb-16 px-4 sm:px-8 max-w-5xl mx-auto flex items-center justify-center"
    >
      <div className="theme-card rounded-3xl p-7 sm:p-12 w-full shadow-2xl space-y-8 relative overflow-hidden">
        {/* Top Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b theme-border font-mono text-xs uppercase tracking-widest theme-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span>Signal Lost // HTTP 404</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#6366F1]" />
            <span>duwarka.dev</span>
          </div>
        </div>

        {/* Center Hero 404 + Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4 text-left">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="font-display text-7xl sm:text-9xl font-extrabold tracking-tighter leading-none text-slate-900 dark:text-white select-none"
            >
              4<span className="font-serif italic font-normal text-[#4F46E5] dark:text-[#38BDF8]">0</span>4
            </motion.div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              You&apos;ve reached uncharted{' '}
              <span className="font-serif italic font-normal text-[#4F46E5] dark:text-[#818CF8]">
                coordinates.
              </span>
            </h1>

            <p className="text-sm sm:text-base theme-muted leading-relaxed">
              The route you entered doesn&apos;t exist on this site. Warp back to the main portfolio or take a quick break in the Arcade.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Magnetic>
                <button
                  onClick={onGoHome}
                  className="px-6 py-3 rounded-full bg-[#6366F1] hover:bg-[#4F46E5] text-white font-semibold text-sm transition flex items-center gap-2 shadow-lg"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Warp Home</span>
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  onClick={onGoArcade}
                  className="px-6 py-3 rounded-full theme-card hover:border-[#6366F1] text-sm font-medium text-slate-900 dark:text-white transition flex items-center gap-2"
                >
                  <Gamepad2 className="w-4 h-4 text-[#4F46E5] dark:text-[#38BDF8]" />
                  <span>Play Mini-Games</span>
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Interactive Diagnostic Terminal */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#0B1120] border border-[#1E293B] p-5 font-mono text-xs text-slate-300 space-y-2.5 shadow-inner">
              <div className="flex items-center justify-between pb-3 border-b border-[#1E293B]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] text-slate-500 flex items-center gap-1.5">
                  <Terminal className="w-3 h-3" />
                  route-diagnostics.sh
                </span>
              </div>

              <p>
                <span className="text-[#38BDF8]">$</span> resolve_route{' '}
                <span className="text-amber-300">--target=&quot;{invalidRoute}&quot;</span>
              </p>
              <p className="text-rose-400">
                [ERR_404] No matching view found at &quot;{invalidRoute}&quot;
              </p>
              <p className="text-slate-400">
                [INFO] Available routes: /#home, /#projects, /#skills, /#arcade
              </p>
              <p className="text-emerald-400">
                [READY] Select a destination below to continue ↓
              </p>
            </div>
          </div>
        </div>

        {/* Quick-Jump Destination Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {quickPortals.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="p-4 rounded-2xl border theme-border hover:border-[#6366F1] transition text-left flex flex-col justify-between h-full group">
                <div className="flex items-center justify-between mb-3">
                  <Icon className="w-4 h-4 text-[#4F46E5] dark:text-[#38BDF8]" />
                  <ArrowUpRight className="w-3.5 h-3.5 theme-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {item.label}
                  </div>
                  <div className="text-xs theme-muted mt-0.5">{item.desc}</div>
                </div>
              </div>
            );

            return item.href ? (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="block">
                {inner}
              </a>
            ) : (
              <button key={item.label} onClick={item.onClick} className="block w-full text-left">
                {inner}
              </button>
            );
          })}
        </div>
      </div>
    </motion.main>
  );
}
