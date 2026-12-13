import { motion } from 'framer-motion';
import { Disc3, Pause, Play, SkipForward, Volume2 } from 'lucide-react';
import { PLAYLIST } from '../utils/musicPlayer';

export default function MusicSection({
  activeIdx,
  playing,
  volume,
  onTogglePlay,
  onSelectTrack,
  onNextTrack,
  onChangeVolume,
}) {
  const current = PLAYLIST[activeIdx] || PLAYLIST[0];

  return (
    <section id="music" className="space-y-6">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest theme-accent">
          03 — Soundtrack
        </span>
        <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
          Coding &amp; Gaming Radio
        </h2>
        <p className="text-sm theme-muted mt-1">
          Continuous instrumental tracks — use the speaker icon in the Navbar anytime to mute or unmute.
        </p>
      </div>

      <div className="theme-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Now Playing Controls */}
        <div className="lg:col-span-6 flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-5">
          <motion.div
            animate={{ rotate: playing ? 360 : 0 }}
            transition={{ duration: 4, repeat: playing ? Infinity : 0, ease: 'linear' }}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl theme-accent-bg flex items-center justify-center shrink-0 shadow-lg"
          >
            <Disc3 className="w-7 h-7 sm:w-8 sm:h-8" />
          </motion.div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest theme-accent">
                {playing ? 'Now Playing' : 'Paused / Muted'}
              </span>
              {playing && (
                <span className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-2 bg-current theme-accent animate-pulse" />
                  <span className="w-0.5 h-3 bg-current theme-accent animate-pulse" />
                  <span className="w-0.5 h-1.5 bg-current theme-accent animate-pulse" />
                </span>
              )}
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white truncate">
              {current.title}
            </h3>
            <p className="font-mono text-xs theme-muted truncate">{current.artist}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onTogglePlay}
              aria-label={playing ? 'Pause music' : 'Play music'}
              className="w-11 h-11 rounded-full theme-accent-bg flex items-center justify-center shadow-md hover:opacity-90 transition"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              onClick={onNextTrack}
              aria-label="Next track"
              className="w-10 h-10 rounded-full border theme-border theme-muted hover:opacity-100 flex items-center justify-center transition"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Track Selector + Volume */}
        <div className="lg:col-span-6 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PLAYLIST.map((track, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={track.id}
                  onClick={() => onSelectTrack(idx)}
                  style={
                    isCurrent
                      ? { borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }
                      : undefined
                  }
                  className={`p-3 rounded-2xl border text-left transition ${
                    isCurrent ? '' : 'theme-border hover:opacity-90'
                  }`}
                >
                  <div className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                    {track.title}
                  </div>
                  <div className="font-mono text-[10px] theme-muted mt-0.5 truncate">
                    {track.vibe}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <Volume2 className="w-4 h-4 theme-muted shrink-0" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => onChangeVolume(Number(e.target.value))}
              className="w-full accent-[var(--accent)] cursor-pointer"
              aria-label="Music volume"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
