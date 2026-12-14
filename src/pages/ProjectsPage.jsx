import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Search, X } from 'lucide-react';
import { GITHUB_URL } from '../data/portfolioData';
import { EASE_EXPO, Magnetic, MaskedReveal } from '../components/MotionPrimitives';
import ProjectPreview from '../components/ProjectPreview';

const CATEGORIES = ['All', 'JavaScript', 'Frontend', 'Full-Stack', 'Python', 'Hackathon'];

export default function ProjectsPage({ repos, onBackToPortfolio }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState(null);

  const filtered = repos.filter((r) => {
    const matchesCat = filter === 'All' || r.category === filter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-24 sm:pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b theme-border">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#4F46E5] dark:text-[#818CF8]">
            GitHub Archive // All Repositories
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
            <MaskedReveal immediate>
              Projects &amp;{' '}
              <span className="font-serif italic font-normal text-[#4F46E5] dark:text-[#818CF8]">
                Case Studies
              </span>
            </MaskedReveal>
          </h1>
          <p className="theme-muted mt-3 max-w-2xl text-base">
            Every project organized by its purpose, description, and key technical highlights. Click any card to inspect details or jump straight to GitHub.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              onClick={onBackToPortfolio}
              className="px-5 py-2.5 rounded-full theme-card hover:border-[#6366F1] text-xs font-mono uppercase tracking-wider transition flex items-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back Home</span>
            </button>
          </Magnetic>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#6366F1] hover:bg-[#4F46E5] text-white text-xs font-mono uppercase tracking-wider transition flex items-center gap-2"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </div>

      {/* Search + Category Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-sm">
          <Search className="w-4 h-4 theme-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, description, or tag..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full theme-card text-sm focus:outline-none focus:border-[#6366F1]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full theme-card">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition ${
                  active ? 'text-white font-semibold' : 'theme-muted hover:text-[#4F46E5] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectsPageFilter"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#6366F1] -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Project Cards */}
      {filtered.length === 0 ? (
        <div className="theme-card rounded-3xl p-12 text-center space-y-3">
          <p className="font-display text-xl font-bold">No matching projects found</p>
          <p className="text-sm theme-muted">Try clearing your search or switching category filters.</p>
          <button
            onClick={() => {
              setFilter('All');
              setSearch('');
            }}
            className="px-5 py-2 rounded-full bg-[#6366F1] text-white text-xs font-mono"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((repo, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE_EXPO }}
                key={repo.name}
                onClick={() => setSelectedRepo(repo)}
                className="group theme-card rounded-3xl overflow-hidden flex flex-col justify-between hover:border-[#6366F1] transition-colors cursor-pointer"
              >
                <div>
                  <div className="h-44 overflow-hidden relative border-b theme-border">
                    <ProjectPreview name={repo.name} />
                    <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B1120]/90 border border-[#1E293B] text-[10px] font-mono text-slate-300">
                      {repo.id} · {repo.year}
                    </div>
                    <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-[#0B1120]/90 border border-[#1E293B] text-[10px] font-mono text-[#38BDF8]">
                      {repo.language}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
                        {repo.tagline}
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors">
                          {repo.title}
                        </h2>
                        <ArrowUpRight className="w-4 h-4 theme-muted group-hover:text-[#6366F1] shrink-0" />
                      </div>
                      <p className="text-sm theme-muted mt-2 leading-relaxed">
                        {repo.description}
                      </p>
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 mt-2 font-mono text-xs text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          <span>Live: {repo.liveUrl.replace(/^https?:\/\//, '')}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    {repo.highlights && (
                      <ul className="space-y-1.5 pt-1">
                        {repo.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs theme-muted">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3 border-t theme-border mt-2">
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {repo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#818CF8]"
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
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-[#4F46E5] dark:text-[#38BDF8] hover:underline"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedRepo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRepo(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="theme-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="h-52 relative overflow-hidden border-b theme-border">
                <ProjectPreview name={selectedRepo.name} />
                <button
                  onClick={() => setSelectedRepo(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#4F46E5] dark:text-[#818CF8]">
                    {selectedRepo.id} // {selectedRepo.tagline} · {selectedRepo.year}
                  </div>
                  <h3 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1">
                    {selectedRepo.title}
                  </h3>
                  <p className="text-sm sm:text-base theme-muted mt-3 leading-relaxed">
                    {selectedRepo.description}
                  </p>
                </div>

                {selectedRepo.highlights && (
                  <div className="space-y-2">
                    <div className="font-mono text-xs uppercase tracking-wider theme-muted">
                      Key Highlights
                    </div>
                    <ul className="space-y-2">
                      {selectedRepo.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t theme-border">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedRepo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#6366F1]/15 text-[#4F46E5] dark:text-[#818CF8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedRepo.liveUrl && (
                      <a
                        href={selectedRepo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-semibold flex items-center gap-2 transition"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={selectedRepo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-full theme-accent-bg text-xs font-mono font-semibold flex items-center gap-2 transition"
                    >
                      <Github className="w-4 h-4" />
                      <span>Open on GitHub</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
