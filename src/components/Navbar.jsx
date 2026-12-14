import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gamepad2, Menu, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { Magnetic } from './MotionPrimitives';
import { playUiClick } from '../utils/sound';

export default function Navbar({ page, darkMode, soundOn, onToggleSound, onToggleTheme, onOpenCmd, onNavigate }) {
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
    { id: 'resume', label: 'Resume' },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 inset-x-0 z-40 px-4"
    >
      <nav className="relative max-w-6xl mx-auto theme-surface rounded-full px-4 sm:px-6 py-2 flex items-center justify-between gap-2 shadow-lg dark:shadow-[0_10px_30px_-10px_rgba(59,130,246,0.35)]">
        {/* Smooth Recessed Ceiling Light Strip + Soft Elliptical Wash (Blue Palette) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-3/5 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#0145F2]/80 dark:via-[#60A5FA] to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 -mt-2 w-4/5 h-14 rounded-[100%] bg-[#0145F2]/12 dark:bg-[#3B82F6]/20 blur-2xl"
        />
        <Magnetic strength={0.2}>
          <button
            onClick={() => onNavigate('portfolio', 'home')}
            className="flex items-center gap-2.5 group py-1"
            data-cursor="HOME"
          >
            <img
              src="./logo.png"
              alt="Duwarka Gupta"
              className="w-7 h-7 rounded-full object-cover border border-[#334155]"
            />
            <span className="font-display font-bold text-sm sm:text-base tracking-tight">
              DUWARKA
            </span>
          </button>
        </Magnetic>

        <div
          className="hidden md:flex items-center gap-1 text-xs font-mono uppercase tracking-wider"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {navLinks.map((link) => {
            const isProjects = link.id === 'projects';
            const isResume = link.id === 'resume';
            const isActive = (isProjects && page === 'projects') || (isResume && page === 'resume');
            const isHovered = hoveredNav === link.id;
            return (
              <button
                key={link.id}
                onMouseEnter={() => setHoveredNav(link.id)}
                onClick={() => {
                  playUiClick(soundOn);
                  if (isProjects) onNavigate('projects');
                  else if (isResume) onNavigate('resume');
                  else onNavigate('portfolio', link.id);
                }}
                style={isActive ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' } : undefined}
                className={`relative px-2.5 lg:px-3.5 py-1.5 rounded-full transition whitespace-nowrap ${isActive
                  ? 'font-semibold'
                  : isHovered
                    ? 'theme-accent'
                    : 'theme-muted'
                  }`}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="navHoverOutline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
                    className="absolute inset-0 rounded-full border-2 -z-10"
                  />
                )}
                {link.label}
              </button>
            );
          })}

          <Magnetic strength={0.2}>
            <button
              onClick={() => onNavigate('arcade')}
              data-cursor="PLAY"
              style={
                page === 'arcade'
                  ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)', borderColor: 'var(--accent)' }
                  : undefined
              }
              className={`ml-1 px-4 py-1.5 rounded-full font-medium flex items-center gap-1.5 border transition ${page === 'arcade'
                ? 'font-semibold'
                : 'theme-border theme-muted hover:opacity-100'
                }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Arcade</span>
            </button>
          </Magnetic>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('arcade')}
            className={`md:hidden px-3 py-1.5 rounded-full text-xs font-mono uppercase flex items-center gap-1.5 border ${page === 'arcade'
              ? 'bg-[#6366F1] text-white border-[#6366F1]'
              : 'theme-border'
              }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Arcade</span>
          </button>

          <button
            onClick={onOpenCmd}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-border text-[11px] font-mono theme-muted hover:border-[#6366F1] transition"
            title="Command Palette"
          >
            <Search className="w-3 h-3" />
            <span>⌘K</span>
          </button>

          <button
            onClick={() => {
              playUiClick(!soundOn, 640);
              onToggleSound();
            }}
            className="p-2 rounded-full border theme-border theme-muted hover:border-[#6366F1] hover:text-[#6366F1] transition"
            aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
            title={soundOn ? 'Sound On' : 'Sound Off'}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => {
              playUiClick(soundOn, 480);
              onToggleTheme();
            }}
            className="p-2 rounded-full border theme-border theme-muted hover:border-[#6366F1] hover:text-[#6366F1] transition"
            aria-label="Toggle Light/Dark mode"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-full border theme-border theme-muted hover:border-[#6366F1] transition"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden max-w-5xl mx-auto mt-2.5 theme-surface rounded-3xl p-4 shadow-xl grid grid-cols-2 gap-2 font-mono text-xs uppercase tracking-wider"
          >
            {navLinks.map((link) => {
              const isProjects = link.id === 'projects';
              const isResume = link.id === 'resume';
              const isActive = (isProjects && page === 'projects') || (isResume && page === 'resume');
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    playUiClick(soundOn);
                    setMobileOpen(false);
                    if (isProjects) onNavigate('projects');
                    else if (isResume) onNavigate('resume');
                    else onNavigate('portfolio', link.id);
                  }}
                  style={isActive ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' } : undefined}
                  className={`py-3 px-4 rounded-2xl border theme-border text-left transition ${
                    isActive ? 'font-semibold' : 'theme-muted hover:opacity-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              onClick={() => {
                playUiClick(soundOn);
                setMobileOpen(false);
                onNavigate('arcade');
              }}
              style={page === 'arcade' ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' } : undefined}
              className={`py-3 px-4 rounded-2xl border theme-border text-left flex items-center gap-2 transition ${
                page === 'arcade' ? 'font-semibold' : 'theme-accent'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Arcade</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
