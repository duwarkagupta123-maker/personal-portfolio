import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL, INSTAGRAM_URL, LEETCODE_URL } from '../data/portfolioData';
import { EASE_EXPO } from './MotionPrimitives';

export default function CommandPalette({ open, onClose, onNavigate, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = [
    { label: 'Go to Home', tag: 'Section', run: () => onNavigate('portfolio', 'home') },
    { label: 'About & Highlights', tag: 'Section', run: () => onNavigate('portfolio', 'about') },
    { label: 'All Projects & Case Studies', tag: 'Page', run: () => onNavigate('projects') },
    { label: 'View / Download Resume (PDF)', tag: 'Page', run: () => onNavigate('resume') },
    { label: 'Technical Skills', tag: 'Section', run: () => onNavigate('portfolio', 'skills') },
    { label: 'Contact & Inquiries', tag: 'Section', run: () => onNavigate('portfolio', 'contact') },
    { label: 'Open Games & Play Zone', tag: 'Arcade', run: () => onNavigate('arcade') },
    { label: 'Toggle Light / Dark Mode', tag: 'Theme', run: onToggleTheme },
    {
      label: `Email ${CONTACT_EMAIL}`,
      tag: 'Mail',
      run: () => {
        window.location.href = `mailto:${CONTACT_EMAIL}`;
      },
    },
    {
      label: 'Open GitHub (@duwarkagupta123-maker)',
      tag: 'External',
      run: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer'),
    },
    {
      label: 'Open LeetCode (@duwarkagupta)',
      tag: 'External',
      run: () => window.open(LEETCODE_URL, '_blank', 'noopener,noreferrer'),
    },
    {
      label: 'Open Instagram (@luckygupta._.09)',
      tag: 'External',
      run: () => window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer'),
    },
  ];

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
            className="w-full max-w-lg theme-surface rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1E293B]">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or action..."
                className="w-full bg-transparent outline-none text-sm font-mono text-slate-900 dark:text-white placeholder:text-slate-500"
              />
              <kbd className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#334155] text-slate-400">
                ESC
              </kbd>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 && (
                <p className="text-xs font-mono text-slate-500 text-center py-6">No matching commands.</p>
              )}
              {filtered.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-slate-800 dark:text-slate-200 hover:bg-[#6366F1]/15 hover:text-[#4F46E5] dark:hover:text-white transition text-left"
                >
                  <span>{item.label}</span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
