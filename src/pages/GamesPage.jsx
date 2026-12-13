import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Maximize2, Minimize2 } from 'lucide-react';
import { GAMES_I_PLAY } from '../data/portfolioData';
import { EASE_EXPO, Magnetic, MaskedReveal } from '../components/MotionPrimitives';
import NeonSnake from '../components/games/NeonSnake';
import CyberMemory from '../components/games/CyberMemory';
import GlitchAim from '../components/games/GlitchAim';
import TicTacToe from '../components/games/TicTacToe';
import ChessGame from '../components/games/ChessGame';
import MusicSection from '../components/MusicSection';

const MINI_GAMES = [
  { id: 'chess', index: '01', label: 'Chess (3 Levels)', desc: 'Casual, Tactical & God AI' },
  { id: 'snake', index: '02', label: 'Neon Snake', desc: 'Arcade grid with speed tiers' },
  { id: 'memory', index: '03', label: 'Cyber Memory', desc: '4×4 pattern match' },
  { id: 'aim', index: '04', label: 'Glitch Aim', desc: '10-target reaction test' },
  { id: 'ttt', index: '05', label: 'Tic-Tac-Toe', desc: '1v1 against tactical AI' },
];

const GENRES = ['All', 'Sandbox', 'Strategy', 'Tactical FPS', 'Open World'];

export default function GamesPage({ onBackToPortfolio, musicState }) {
  const [genreFilter, setGenreFilter] = useState('All');
  const [activeGame, setActiveGame] = useState('chess');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const gameStageRef = useRef(null);

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape' && isFullscreen && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (gameStageRef.current?.requestFullscreen) {
        gameStageRef.current.requestFullscreen().catch(() => {});
      }
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const filteredGames =
    genreFilter === 'All'
      ? GAMES_I_PLAY
      : GAMES_I_PLAY.filter((g) => g.genre === genreFilter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-24 sm:pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-12"
    >
      {/* Arcade Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b theme-border">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest theme-accent">
            Off-The-Clock // Arcade &amp; Rotation
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight mt-3">
            <MaskedReveal immediate>
              Games I Play &amp;{' '}
              <span className="font-serif italic font-normal theme-accent">Play Zone</span>
            </MaskedReveal>
          </h1>
          <p className="theme-muted mt-4 max-w-2xl text-base sm:text-lg">
            My current competitive rotation alongside four browser-native mini-games. High scores are persisted locally.
          </p>
        </div>

        <Magnetic>
          <button
            onClick={onBackToPortfolio}
            className="self-start md:self-auto px-5 py-2.5 rounded-full border theme-border text-xs font-mono uppercase tracking-wider hover:opacity-80 transition flex items-center gap-2 theme-card"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Work</span>
          </button>
        </Magnetic>
      </div>

      {/* Section 1: Interactive Play Zone */}
      <section id="play-zone" className="space-y-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest theme-accent">
            01 — Interactive
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight mt-1">
            Browser Play Zone
          </h2>
        </div>

        {/* Game Selector Tabs with layoutId */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {MINI_GAMES.map((g, idx) => {
            const active = activeGame === g.id;
            const spanLastOnMobile = idx === MINI_GAMES.length - 1 ? 'col-span-2 sm:col-span-1' : '';
            return (
              <button
                key={g.id}
                onClick={() => setActiveGame(g.id)}
                style={active ? { color: 'var(--accent-contrast)', borderColor: 'var(--accent)' } : undefined}
                className={`relative p-4 sm:p-5 rounded-2xl text-left border transition-colors ${spanLastOnMobile} ${
                  active ? '' : 'theme-card'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeMiniGame"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{ backgroundColor: 'var(--accent)' }}
                    className="absolute inset-0 rounded-2xl -z-10"
                  />
                )}
                <div className={`font-mono text-[11px] ${active ? 'opacity-80' : 'theme-accent'}`}>
                  {g.index}
                </div>
                <div className="font-display font-bold text-lg mt-1 text-slate-900 dark:text-white" style={active ? { color: 'var(--accent-contrast)' } : undefined}>{g.label}</div>
                <div className={`text-xs mt-1 ${active ? 'opacity-85' : 'theme-muted'}`}>
                  {g.desc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Game Stage */}
        <div
          ref={gameStageRef}
          style={isFullscreen ? { backgroundColor: 'var(--bg)' } : undefined}
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 p-4 sm:p-10 overflow-y-auto flex flex-col justify-between'
              : 'theme-card rounded-3xl p-6 sm:p-10 shadow-xl'
          }
        >
          <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b theme-border">
            <div className="font-mono text-xs uppercase tracking-widest theme-accent">
              {MINI_GAMES.find((g) => g.id === activeGame)?.label}
            </div>
            <button
              onClick={toggleFullscreen}
              className="px-3.5 py-1.5 rounded-full border theme-border text-xs font-mono theme-muted hover:text-[#0145F2] dark:hover:text-[#60A5FA] hover:border-[var(--accent)] transition flex items-center gap-1.5"
              title={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Exit Full Screen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full Screen</span>
                </>
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: EASE_EXPO }}
              className="my-auto"
            >
              {activeGame === 'chess' && <ChessGame />}
              {activeGame === 'snake' && <NeonSnake />}
              {activeGame === 'memory' && <CyberMemory />}
              {activeGame === 'aim' && <GlitchAim />}
              {activeGame === 'ttt' && <TicTacToe />}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Section 2: Games I Play */}
      <section id="my-rotation" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest theme-accent">
              02 — Rotation
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight mt-1">
              Games I Play
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-full border theme-border">
            {GENRES.map((g) => {
              const active = genreFilter === g;
              return (
                <button
                  key={g}
                  onClick={() => setGenreFilter(g)}
                  style={active ? { color: 'var(--accent-contrast)' } : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition ${
                    active ? 'font-semibold' : 'theme-muted hover:text-[#4F46E5] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="genreFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      style={{ backgroundColor: 'var(--accent)' }}
                      className="absolute inset-0 rounded-full -z-10"
                    />
                  )}
                  {g}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.04, ease: EASE_EXPO }}
                key={game.title}
                className="theme-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs mb-4">
                    <span className="theme-accent">{game.index}</span>
                    <span className="px-2.5 py-0.5 rounded-full border theme-border theme-muted">
                      {game.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight mb-1">
                    {game.title}
                  </h3>
                  <p className="font-mono text-xs theme-muted mb-3">
                    {game.genre} · {game.platform}
                  </p>
                  <p className="text-sm theme-muted leading-relaxed">
                    {game.note}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t theme-border flex items-center justify-between font-mono text-xs theme-muted">
                  <span>Role: {game.role}</span>
                  <span>{game.hours}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Section 3: Coding & Gaming Radio */}
      <MusicSection {...musicState} />
    </motion.div>
  );
}
