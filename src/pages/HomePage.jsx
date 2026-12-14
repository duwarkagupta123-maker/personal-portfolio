import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, Code2, Copy, FileText, Gamepad2, Github, Instagram, Layers, Linkedin, Mail, Sparkles, Terminal, Trophy } from 'lucide-react';
import {
  CERTIFICATIONS,
  CONTACT_EMAIL,
  GITHUB_URL,
  GITHUB_USERNAME,
  HACKATHONS,
  INSTAGRAM_URL,
  INSTAGRAM_USERNAME,
  LEETCODE_URL,
  LEETCODE_USERNAME,
  LINKEDIN_URL,
  LINKEDIN_USERNAME,
  SKILL_GROUPS,
  TECH_MARQUEE,
} from '../data/portfolioData';
import { EASE_EXPO, Magnetic, MaskedReveal } from '../components/MotionPrimitives';
import ProjectPreview from '../components/ProjectPreview';
import DraggableToolkit from '../components/DraggableToolkit';
import DeveloperJourney from '../components/DeveloperJourney';

const CATEGORIES = ['All', 'JavaScript', 'Frontend', 'Full-Stack', 'Python', 'Hackathon'];

const PHOTOS = [
  {
    id: 'dev',
    label: 'Build Mode',
    src: import.meta.env.VITE_PHOTO_DEV || './profile-dev.jpg',
    caption: 'STUDIO // BUILD LEARN GROW',
  },
  {
    id: 'casual',
    label: 'Off-Duty',
    src: import.meta.env.VITE_PHOTO_CASUAL || './photo-casual.jpg',
    caption: 'OFF-THE-CLOCK',
  },
];

export default function HomePage({ repos, ghStats, onNavigate, onShowToast }) {
  const [projectFilter, setProjectFilter] = useState('All');
  const [activePhoto, setActivePhoto] = useState(0);
  const [istTime, setIstTime] = useState(() =>
    new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setIstTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    }, 15000);
    return () => clearInterval(id);
  }, []);

  const copyText = (text, label) => {
    navigator.clipboard?.writeText(text).then(() => {
      onShowToast(`${label} copied to clipboard!`);
    });
  };

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(heroScroll, [0, 1], [0, 36]);
  const imageScale = useTransform(heroScroll, [0, 1], [1, 1.04]);

  const filteredRepos =
    projectFilter === 'All' ? repos : repos.filter((r) => r.category === projectFilter);

  const openGmailDirect = () => {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        CONTACT_EMAIL
      )}&su=${encodeURIComponent('Hello Duwarka — Portfolio Inquiry')}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-24 sm:pt-28"
    >
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} id="home" className="px-4 sm:px-8 max-w-7xl mx-auto pb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 pb-5 border-b theme-border font-mono text-[10px] sm:text-[11px] uppercase tracking-widest theme-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>Open to Internships, Hackathons &amp; Collabs</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-6">
            <span>IST · {istTime}</span>
            <span>@{GITHUB_USERNAME}</span>
            <span>{ghStats.public_repos} Repos</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 sm:pt-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-display text-[2.15rem] sm:text-5xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.04] text-slate-900 dark:text-[#FDF8F0]">
              <MaskedReveal immediate delay={0.05}>Building thoughtful</MaskedReveal>
              <MaskedReveal immediate delay={0.14}>
                <span className="font-serif italic font-normal theme-accent pr-3">
                  digital products
                </span>
                &amp;
              </MaskedReveal>
              <MaskedReveal immediate delay={0.23}>interactive systems.</MaskedReveal>
            </h1>

            <MaskedReveal immediate delay={0.3}>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                I&apos;m <strong className="text-slate-900 dark:text-white">Duwarka Gupta</strong> — a Full-Stack Developer at{' '}
                <span className="hl-marker text-[#4F46E5] dark:text-[#818CF8] font-semibold">
                  Chitkara University
                </span>{' '}
                focused on{' '}
                <span className="hl-curvy text-slate-900 dark:text-white font-medium">
                  tactile web interfaces
                </span>
                , scalable JavaScript architectures, and browser-native experiences.
              </p>
            </MaskedReveal>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: EASE_EXPO }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic>
                <button
                  onClick={() => onNavigate('projects')}
                  data-cursor="VIEW"
                  className="px-6 py-3 rounded-full theme-accent-bg font-semibold text-sm transition flex items-center gap-2 shadow-lg"
                >
                  <span>Selected Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Magnetic>

              <Magnetic>
                <button
                  onClick={() => onNavigate('arcade')}
                  data-cursor="PLAY"
                  className="px-6 py-3 rounded-full theme-card hover:border-[#6366F1] text-sm font-medium text-slate-900 dark:text-white transition flex items-center gap-2"
                >
                  <Gamepad2 className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
                  <span>Games &amp; Arcade</span>
                </button>
              </Magnetic>

              <button
                onClick={() => onNavigate('resume')}
                className="px-5 py-3 rounded-full border theme-border hover:border-[var(--accent)] text-sm font-medium transition flex items-center gap-2"
              >
                <FileText className="w-4 h-4 theme-accent" />
                <span>Resume</span>
              </button>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-3 text-xs font-mono uppercase tracking-wider theme-muted hover:text-[#4F46E5] dark:hover:text-white transition flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={LEETCODE_URL}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-3 text-xs font-mono uppercase tracking-wider theme-muted hover:text-[#4F46E5] dark:hover:text-white transition flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                <span>LeetCode</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-3 text-xs font-mono uppercase tracking-wider theme-muted hover:text-[#4F46E5] dark:hover:text-white transition flex items-center gap-2"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </motion.div>

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2 max-w-lg text-center sm:text-left">
              <div className="theme-card rounded-2xl p-3 sm:p-3.5">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#4F46E5] dark:text-[#818CF8]">{ghStats.public_repos}+</div>
                <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider theme-muted mt-0.5">
                  Repos
                </div>
              </div>
              <div className="theme-card rounded-2xl p-3 sm:p-3.5">
                <div className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">4+</div>
                <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider theme-muted mt-0.5">
                  Stacks
                </div>
              </div>
              <div className="theme-card rounded-2xl p-3 sm:p-3.5">
                <div className="font-display text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400">5</div>
                <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider theme-muted mt-0.5">
                  Games
                </div>
              </div>
            </div>
          </div>

          {/* Parallax Portrait & 4-Photo Switcher */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_EXPO }}
              className="theme-card rounded-3xl p-4 space-y-3 shadow-xl"
            >
              <div
                onContextMenu={(e) => e.preventDefault()}
                className="relative overflow-hidden rounded-2xl aspect-[4/4.1] bg-[#0B1120] select-none"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={PHOTOS[activePhoto].id}
                    style={{ y: imageY, scale: imageScale, WebkitTouchCallout: 'none' }}
                    initial={{ opacity: 0.35, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.32, ease: EASE_EXPO }}
                    src={PHOTOS[activePhoto].src}
                    alt={`Duwarka Gupta - ${PHOTOS[activePhoto].label}`}
                    draggable={false}
                    className="w-full h-full object-cover object-top pointer-events-none select-none"
                  />
                </AnimatePresence>
                {/* Transparent anti-save / anti-drag overlay */}
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  className="absolute inset-0 z-10"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 bg-[#0B1120]/85 border-t border-[#1E293B] text-white flex items-center justify-between font-mono text-[11px]">
                  <span>DUWARKA GUPTA</span>
                  <span className="text-[#818CF8]">{PHOTOS[activePhoto].caption}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto">
                {PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.id}
                    onClick={() => setActivePhoto(idx)}
                    style={
                      activePhoto === idx
                        ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }
                        : undefined
                    }
                    className={`flex-1 py-1.5 px-2.5 rounded-xl font-mono text-[10px] uppercase tracking-wider transition whitespace-nowrap ${activePhoto === idx
                      ? 'font-semibold'
                      : 'border theme-border theme-muted hover:opacity-100'
                      }`}
                  >
                    {photo.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl border theme-border flex items-center gap-2.5">
                  <Terminal className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                  <div>
                    <div className="text-[10px] theme-muted uppercase">Focus</div>
                    <div className="font-medium text-slate-900 dark:text-white">React &amp; Node</div>
                  </div>
                </div>
                <div className="p-3 rounded-xl border theme-border flex items-center gap-2.5">
                  <Gamepad2 className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                  <div>
                    <div className="text-[10px] theme-muted uppercase">Off-Clock</div>
                    <div className="font-medium text-slate-900 dark:text-white">Roblox &amp; Chess</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- TECH MARQUEE --- */}
      <div className="border-y theme-border theme-surface py-3.5 overflow-hidden">
        <div className="marquee-track flex items-center gap-12 font-mono text-xs uppercase tracking-widest theme-muted">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
            <div key={idx} className="flex items-center gap-12 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#4F46E5] dark:text-[#6366F1]">/</span>
            </div>
          ))}
        </div>
      </div>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="px-4 sm:px-8 max-w-7xl mx-auto py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#818CF8]">
              01 — Overview
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Engineering with{' '}
              <span className="font-serif italic font-normal text-[#4F46E5] dark:text-[#818CF8]">clarity</span> &amp; craft.
            </h2>
            <MaskedReveal>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                I build software that balances{' '}
                <span className="hl-arc text-slate-900 dark:text-white font-semibold">
                  structural clarity
                </span>{' '}
                with expressive motion. From simulating multi-hazard insurance gaps in{' '}
                <strong className="text-slate-900 dark:text-white">Risk-Umbrella</strong> to designing full booking flows in{' '}
                <strong className="text-slate-900 dark:text-white">Margway</strong>, every project starts with clean architecture and ends with tactile detail.
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.1}>
              <p className="text-sm theme-muted leading-relaxed">
                Currently studying at{' '}
                <span className="text-slate-900 dark:text-white font-medium">Chitkara University</span>, shipping{' '}
                <span className="hl-zigzag text-slate-900 dark:text-white font-medium">
                  open-source projects
                </span>{' '}
                on GitHub, and competing in tactical FPS &amp; blitz chess.
              </p>
            </MaskedReveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="theme-card rounded-2xl p-5 space-y-2">
              <Code2 className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8]" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Full-Stack Craft</h3>
              <p className="text-sm theme-muted leading-relaxed">
                React, JavaScript, Node.js, Python &amp; Java OOPS — shipping end-to-end apps.
              </p>
            </div>
            <div className="theme-card rounded-2xl p-5 space-y-2">
              <Sparkles className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8]" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Motion &amp; UI</h3>
              <p className="text-sm theme-muted leading-relaxed">
                Framer Motion micro-interactions, responsive layouts, and accessible design.
              </p>
            </div>
            <div className="theme-card rounded-2xl p-5 space-y-2">
              <Layers className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8]" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Hackathon Speed</h3>
              <p className="text-sm theme-muted leading-relaxed">
                Rapid prototyping under pressure — Hack Helix, FINVASIA, SIH Internal 2026 &amp; The Builder&apos;s Theory.
              </p>
            </div>
            <button
              onClick={() => onNavigate('arcade')}
              data-cursor="PLAY"
              className="theme-card rounded-2xl p-5 space-y-2 text-left hover:border-[#6366F1] transition-colors"
            >
              <Gamepad2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center justify-between">
                <span>Arcade &amp; Games</span>
                <ArrowUpRight className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
              </h3>
              <p className="text-sm theme-muted leading-relaxed">
                Check out my gaming rotation &amp; play 4 mini-games right in your browser.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* --- PROJECTS GRID (TOP 4 FEATURED + LINK TO FULL ARCHIVE) --- */}
      <section id="projects" className="px-4 sm:px-8 max-w-7xl mx-auto py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest theme-accent">
              02 — Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-1.5">
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full theme-card">
              {CATEGORIES.map((cat) => {
                const active = projectFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setProjectFilter(cat)}
                    style={active ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' } : undefined}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition ${
                      active ? 'font-semibold' : 'theme-muted hover:opacity-100'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onNavigate('projects')}
              className="px-4 py-2 rounded-full theme-accent-bg text-xs font-mono font-semibold flex items-center gap-1.5 shadow-md hover:opacity-90 transition"
            >
              <span>View All {repos.length} Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredRepos.slice(0, 4).map((repo, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.32, delay: idx * 0.03, ease: EASE_EXPO }}
                key={repo.name}
                onClick={() => window.open(repo.liveUrl || repo.html_url, '_blank', 'noopener,noreferrer')}
                data-cursor="OPEN"
                className="group theme-card rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <div>
                  <div className="h-44 overflow-hidden relative border-b theme-border bg-[#0B1120] group-hover:brightness-110 transition">
                    <ProjectPreview name={repo.name} />
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-[var(--accent)] transition-colors">
                        {repo.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 theme-muted group-hover:text-[var(--accent)] shrink-0" />
                    </div>
                    <p className="text-xs theme-muted leading-relaxed line-clamp-3">
                      {repo.description}
                    </p>
                    {repo.liveUrl && (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline pt-0.5"
                      >
                        <span>Live: {repo.liveUrl.replace(/^https?:\/\//, '')}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {repo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono theme-accent-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="theme-muted hover:text-[var(--accent)] transition shrink-0"
                    title="View GitHub Source"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* --- CAPABILITIES / SKILLS --- */}
      <section id="skills" className="px-4 sm:px-8 max-w-7xl mx-auto py-12">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest theme-accent">
            03 — Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-1.5">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_EXPO }}
              className="theme-card rounded-2xl p-6 hover:border-[var(--accent)] transition-colors"
            >
              <span className="font-mono text-xs text-[#4F46E5] dark:text-[#818CF8]">{group.index}</span>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1.5 mb-4">{group.title}</h3>
              <ul className="space-y-2 text-sm theme-muted font-mono">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-8">
          <DeveloperJourney />
        </div>

        <div className="mt-6">
          <DraggableToolkit
            onSelectCategory={(cat) => {
              setProjectFilter(cat);
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </section>

      {/* --- HACKATHONS & CERTIFICATIONS --- */}
      <section id="achievements" className="px-4 sm:px-8 max-w-7xl mx-auto py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest theme-accent">
              04 — Milestones
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-1.5">
              Hackathons &amp;{' '}
              <span className="font-serif italic font-normal theme-accent">Certifications.</span>
            </h2>
          </div>

          <button
            onClick={() => onNavigate('resume')}
            className="self-start sm:self-auto px-4 py-2 rounded-full theme-card hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider transition flex items-center gap-1.5"
          >
            <span>View Full Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Hackathons 3x2 Grid */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-4 h-4 text-[#0145F2] dark:text-[#60A5FA]" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Hackathons &amp; Challenges (6 Competitions — Thapar &amp; Chitkara)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HACKATHONS.map((hack, i) => (
              <motion.div
                key={hack.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: EASE_EXPO }}
                className="theme-card rounded-2xl p-6 hover:border-[var(--accent)] transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#4F46E5] dark:text-[#818CF8] truncate">
                    {hack.index} // {hack.organizer}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#0145F2]/10 text-[#0145F2] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA] shrink-0">
                    {hack.tag}
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {hack.title}
                </h4>
                <p className="text-sm theme-muted leading-relaxed">
                  {hack.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-[#0145F2] dark:text-[#60A5FA]" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-700 dark:text-slate-300">
              Verified Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={cert.issuer}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: EASE_EXPO }}
                className="theme-card rounded-2xl p-5 hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-[#0145F2] dark:text-[#60A5FA]">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-slate-300/60 dark:border-slate-700 theme-muted shrink-0">
                      {cert.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm theme-muted leading-relaxed">
                    {cert.title}
                  </p>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#0145F2] dark:text-[#60A5FA] hover:underline pt-1"
                  >
                    <span>{cert.verifyLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ARCADE BANNER --- */}
      <section className="px-4 sm:px-8 max-w-7xl mx-auto py-8">
        <motion.button
          whileHover={{ scale: 0.995 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => onNavigate('arcade')}
          data-cursor="PLAY"
          className="w-full text-left p-7 sm:p-9 rounded-3xl theme-card hover:border-[#6366F1] transition flex flex-col md:flex-row md:items-center justify-between gap-6 group shadow-lg"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Off-The-Clock // Interactive
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Games I Play &amp;{' '}
              <span className="font-serif italic font-normal text-[#4F46E5] dark:text-[#818CF8]">Browser Arcade</span>
            </h2>
            <p className="text-sm sm:text-base theme-muted max-w-xl">
              Explore my current gaming rotation or play 4 custom-built mini-games: Neon Snake, Cyber Memory, Glitch Aim, and Tic-Tac-Toe.
            </p>
          </div>

          <div className="w-14 h-14 rounded-full bg-[#6366F1] text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
            <ArrowUpRight className="w-6 h-6" />
          </div>
        </motion.button>
      </section>

      {/* --- CONTACT SECTION (DIRECT 1-CLICK ACTIONS) --- */}
      <section id="contact" className="px-4 sm:px-8 max-w-7xl mx-auto py-12">
        <div className="theme-card rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest theme-accent">
                05 — Connect
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mt-1.5">
                Let&apos;s work{' '}
                <span className="font-serif italic font-normal theme-accent">together.</span>
              </h2>
              <p className="text-sm sm:text-base theme-muted mt-2.5 leading-relaxed">
                Whether you have an internship opportunity, hackathon idea, or freelance project, reach out directly in one click.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic>
                <button
                  type="button"
                  onClick={openGmailDirect}
                  data-cursor="SEND"
                  className="px-7 py-3.5 rounded-full theme-accent-bg font-semibold text-sm transition flex items-center gap-2 shadow-lg"
                >
                  <Mail className="w-4 h-4" />
                  <span>Message on Gmail</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Magnetic>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="px-6 py-3.5 rounded-full border theme-border text-sm font-medium hover:border-[var(--accent)] transition flex items-center gap-2"
              >
                <span>Open Mail App</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between p-4 rounded-2xl border theme-border hover:border-[var(--accent)] transition">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 hover:underline truncate"
              >
                <Mail className="w-4 h-4 theme-accent shrink-0" />
                <span className="truncate">{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={() => copyText(CONTACT_EMAIL, 'Email')}
                className="p-1.5 rounded-lg hover:bg-[var(--accent-soft)] theme-muted hover:text-[var(--accent)] transition shrink-0"
                title="Copy Email"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl border theme-border hover:border-[var(--accent)] transition">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:underline truncate"
              >
                <Github className="w-4 h-4 theme-accent shrink-0" />
                <span className="truncate">github.com/{GITHUB_USERNAME}</span>
              </a>
              <button
                type="button"
                onClick={() => copyText(GITHUB_URL, 'GitHub URL')}
                className="p-1.5 rounded-lg hover:bg-[var(--accent-soft)] theme-muted hover:text-[var(--accent)] transition shrink-0"
                title="Copy GitHub URL"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl border theme-border hover:border-[var(--accent)] transition">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:underline truncate"
              >
                <Linkedin className="w-4 h-4 theme-accent shrink-0" />
                <span className="truncate">linkedin.com/in/{LINKEDIN_USERNAME}</span>
              </a>
              <button
                type="button"
                onClick={() => copyText(LINKEDIN_URL, 'LinkedIn URL')}
                className="p-1.5 rounded-lg hover:bg-[var(--accent-soft)] theme-muted hover:text-[var(--accent)] transition shrink-0"
                title="Copy LinkedIn URL"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl border theme-border hover:border-[var(--accent)] transition">
              <a
                href={LEETCODE_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:underline truncate"
              >
                <Code2 className="w-4 h-4 theme-accent shrink-0" />
                <span className="truncate">leetcode.com/u/{LEETCODE_USERNAME}</span>
              </a>
              <button
                type="button"
                onClick={() => copyText(LEETCODE_URL, 'LeetCode URL')}
                className="p-1.5 rounded-lg hover:bg-[var(--accent-soft)] theme-muted hover:text-[var(--accent)] transition shrink-0"
                title="Copy LeetCode URL"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl border theme-border hover:border-[var(--accent)] transition">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:underline truncate"
              >
                <Instagram className="w-4 h-4 theme-accent shrink-0" />
                <span className="truncate">@{INSTAGRAM_USERNAME}</span>
              </a>
              <button
                type="button"
                onClick={() => copyText(INSTAGRAM_URL, 'Instagram URL')}
                className="p-1.5 rounded-lg hover:bg-[var(--accent-soft)] theme-muted hover:text-[var(--accent)] transition shrink-0"
                title="Copy Instagram URL"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl border theme-border flex items-center justify-between">
              <span className="theme-muted">Status · IST {istTime}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Open for Collabs</span>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
