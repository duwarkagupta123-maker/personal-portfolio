import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Code2, Github, Instagram, Mail } from 'lucide-react';
import { CONTACT_EMAIL, CURATED_REPOS, GITHUB_URL, GITHUB_USERNAME, INSTAGRAM_URL, LEETCODE_URL } from './data/portfolioData';
import { getAudioElement, PLAYLIST } from './utils/musicPlayer';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import InteractiveBackground from './components/InteractiveBackground';
import {
  Preloader,
  RefreshLoader,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import GamesPage from './pages/GamesPage';
import ResumePage from './pages/ResumePage';
import NotFoundPage from './pages/NotFoundPage';

const VALID_HASHES = new Set(['', '#home', '#about', '#projects', '#skills', '#contact', '#arcade', '#resume']);

function getInitialPage() {
  const { pathname, hash } = window.location;
  const isRootPath = pathname === '/' || pathname === '/index.html';
  if (!isRootPath || !VALID_HASHES.has(hash)) return 'not-found';
  if (hash === '#arcade') return 'arcade';
  if (hash === '#projects') return 'projects';
  if (hash === '#resume') return 'resume';
  return 'portfolio';
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('dg_dark') !== 'false');
  const [soundOn, setSoundOn] = useState(() => localStorage.getItem('dg_sound') !== 'false');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [activeTrackIdx, setActiveTrackIdx] = useState(1); // Default: Ocean Breeze
  const [musicVolume, setMusicVolume] = useState(0.45);
  const [showTop, setShowTop] = useState(false);
  const [isReturnVisit] = useState(() => Boolean(sessionStorage.getItem('dg_session_loaded')));
  const [page, setPage] = useState(getInitialPage);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [repos, setRepos] = useState(CURATED_REPOS);
  const [ghStats, setGhStats] = useState({ public_repos: 13, followers: 1 });
  const [toast, setToast] = useState('');
  const pendingSectionRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('dg_dark', String(darkMode));
  }, [darkMode]);

  // Play song automatically when entering Arcade (if sound is on); pause when leaving Arcade
  useEffect(() => {
    const audio = getAudioElement();
    if (!audio) return;
    audio.volume = musicVolume;

    if (page === 'arcade' && soundOn) {
      audio
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => {});
    } else if (page !== 'arcade') {
      audio.pause();
      setMusicPlaying(false);
    }
  }, [page]);

  const handleToggleSound = () => {
    const audio = getAudioElement();
    setSoundOn((prev) => {
      const next = !prev;
      localStorage.setItem('dg_sound', String(next));
      if (audio) {
        if (!next) {
          audio.pause();
          setMusicPlaying(false);
        } else if (page === 'arcade') {
          audio
            .play()
            .then(() => setMusicPlaying(true))
            .catch(() => {});
        }
      }
      return next;
    });
  };

  const handleTogglePlay = () => {
    const audio = getAudioElement();
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      setSoundOn(true);
      localStorage.setItem('dg_sound', 'true');
      audio
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => {});
    }
  };

  const handleSelectTrack = (idx) => {
    const audio = getAudioElement();
    setActiveTrackIdx(idx);
    if (!audio) return;
    audio.src = PLAYLIST[idx].src;
    setSoundOn(true);
    localStorage.setItem('dg_sound', 'true');
    audio
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => {});
  };

  const handleNextTrack = () => {
    handleSelectTrack((activeTrackIdx + 1) % PLAYLIST.length);
  };

  const handleChangeVolume = (vol) => {
    setMusicVolume(vol);
    const audio = getAudioElement();
    if (audio) audio.volume = vol;
  };

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 280);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onLocationChange = () => setPage(getInitialPage());
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGhStats({ public_repos: data.public_repos, followers: data.followers || 1 });
        }
      })
      .catch(() => {});

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`)
      .then((r) => (r.ok ? r.json() : null))
      .then((liveRepos) => {
        if (!Array.isArray(liveRepos)) return;
        setRepos((prev) => {
          const updated = prev.map((item) => {
            const match = liveRepos.find((lr) => lr.name.toLowerCase() === item.name.toLowerCase());
            if (!match) return item;
            return {
              ...item,
              stargazers_count: match.stargazers_count ?? item.stargazers_count,
              description: (match.description || item.description).replace(/\*\*/g, ''),
              language: match.language || item.language,
              liveUrl: match.homepage || item.liveUrl,
            };
          });

          // Automatically append any newly pushed public repos (excluding personal-portfolio itself)
          const knownNames = new Set(updated.map((u) => u.name.toLowerCase()));
          const newOnes = liveRepos
            .filter(
              (lr) =>
                !lr.private &&
                lr.name.toLowerCase() !== 'personal-portfolio' &&
                !knownNames.has(lr.name.toLowerCase()) &&
                lr.description
            )
            .map((lr, idx) => ({
              id: String(updated.length + idx + 1).padStart(2, '0'),
              name: lr.name,
              title: lr.name.replace(/[-_]/g, ' '),
              year: (lr.pushed_at || '2026').slice(0, 4),
              tagline: `${lr.language || 'Web'} Repository`,
              description: lr.description.replace(/\*\*/g, ''),
              language: lr.language || 'Code',
              category: lr.language === 'Python' ? 'Python' : 'JavaScript',
              tags: [lr.language || 'GitHub', 'Open Source'],
              html_url: lr.html_url,
              liveUrl: lr.homepage || undefined,
              stargazers_count: lr.stargazers_count ?? 0,
            }));

          return [...updated, ...newOnes];
        });
      })
      .catch(() => {});
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const scrollToSectionById = (sectionId) => {
    const attemptScroll = (tries = 0) => {
      const el = document.getElementById(sectionId);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 116;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        pendingSectionRef.current = null;
      } else if (tries < 20) {
        setTimeout(() => attemptScroll(tries + 1), 50);
      }
    };
    attemptScroll();
  };

  useEffect(() => {
    if (page === 'portfolio' && pendingSectionRef.current) {
      scrollToSectionById(pendingSectionRef.current);
    }
  }, [page]);

  const navigateTo = (targetPage, sectionId) => {
    if (targetPage === 'arcade') {
      pendingSectionRef.current = null;
      setPage('arcade');
      window.history.replaceState(null, '', '/#arcade');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetPage === 'projects') {
      pendingSectionRef.current = null;
      setPage('projects');
      window.history.replaceState(null, '', '/#projects');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetPage === 'resume') {
      pendingSectionRef.current = null;
      setPage('resume');
      window.history.replaceState(null, '', '/#resume');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.replaceState(null, '', sectionId ? `/#${sectionId}` : '/');
      if (page === 'portfolio') {
        if (sectionId) scrollToSectionById(sectionId);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        pendingSectionRef.current = sectionId || null;
        setPage('portfolio');
        if (!sectionId) window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen relative transition-colors duration-300" style={{ color: 'var(--text)' }}>
      <InteractiveBackground darkMode={darkMode} />
      <ScrollProgressBar />

      <AnimatePresence>
        {loading &&
          (isReturnVisit ? (
            <RefreshLoader key="refresh" onComplete={() => setLoading(false)} />
          ) : (
            <Preloader key="first-visit" onComplete={() => setLoading(false)} />
          ))}
      </AnimatePresence>

      <Navbar
        page={page}
        darkMode={darkMode}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onToggleTheme={() => setDarkMode((d) => !d)}
        onOpenCmd={() => setCmdOpen(true)}
        onNavigate={navigateTo}
      />

      {toast && (
        <div className="fixed top-20 right-5 z-50 px-5 py-3 rounded-full theme-surface text-xs font-mono text-[#818CF8] shadow-xl">
          {toast}
        </div>
      )}

      <AnimatePresence mode="wait">
        {page === 'not-found' ? (
          <NotFoundPage
            key="not-found"
            invalidRoute={`${window.location.pathname}${window.location.hash}`}
            onGoHome={() => navigateTo('portfolio', 'home')}
            onGoProjects={() => navigateTo('projects')}
            onGoArcade={() => navigateTo('arcade')}
          />
        ) : page === 'projects' ? (
          <ProjectsPage
            key="projects"
            repos={repos}
            onBackToPortfolio={() => navigateTo('portfolio', 'home')}
          />
        ) : page === 'resume' ? (
          <ResumePage
            key="resume"
            onBackToPortfolio={() => navigateTo('portfolio', 'home')}
          />
        ) : page === 'arcade' ? (
          <GamesPage
            key="arcade"
            onBackToPortfolio={() => navigateTo('portfolio', 'home')}
            musicState={{
              activeIdx: activeTrackIdx,
              playing: musicPlaying,
              volume: musicVolume,
              onTogglePlay: handleTogglePlay,
              onSelectTrack: handleSelectTrack,
              onNextTrack: handleNextTrack,
              onChangeVolume: handleChangeVolume,
            }}
          />
        ) : (
          <HomePage
            key="portfolio"
            repos={repos}
            ghStats={ghStats}
            onNavigate={navigateTo}
            onShowToast={showToast}
          />
        )}
      </AnimatePresence>

      <footer className="border-t theme-border pt-8 pb-20 sm:pb-10 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono theme-muted">
          <p>© {new Date().getFullYear()} Duwarka Gupta · Built with React &amp; Framer Motion</p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#6366F1] transition flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#6366F1] transition flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={LEETCODE_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#6366F1] transition flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>LeetCode</span>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#6366F1] transition flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <button onClick={() => navigateTo('resume')} className="hover:text-[#6366F1] transition">
              Resume
            </button>
            <button onClick={() => navigateTo('arcade')} className="hover:text-[#6366F1] transition">
              Arcade
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#6366F1] transition flex items-center gap-1"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full theme-accent-bg shadow-xl flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={navigateTo}
        onToggleTheme={() => setDarkMode((d) => !d)}
      />
    </div>
  );
}
