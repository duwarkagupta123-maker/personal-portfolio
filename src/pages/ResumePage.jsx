import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, Printer } from 'lucide-react';
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  GITHUB_USERNAME,
  LEETCODE_URL,
  LEETCODE_USERNAME,
  LINKEDIN_URL,
  LINKEDIN_USERNAME,
} from '../data/portfolioData';
import { EASE_EXPO, Magnetic } from '../components/MotionPrimitives';

const RESUME_PROJECTS = [
  {
    name: 'ChalkPlus',
    subtitle: 'Student Academic Portal',
    tech: 'React, Tailwind CSS, Express, Puppeteer',
    liveLabel: 'chalkplus.vercel.app',
    url: 'https://chalkplus.vercel.app',
    bullets: [
      'Engineered a high-speed alternative to Chitkara University’s Chalkpad for tracking attendance and class timetables.',
      'Built automated Puppeteer-based data syncing served through an Express REST backend and responsive React UI.',
    ],
  },
  {
    name: 'CodeKaro',
    subtitle: 'OOPS Practice Judge',
    tech: 'Java, OOPS, HTML5, CSS3, JavaScript',
    liveLabel: 'oops-judge.vercel.app',
    url: 'https://oops-judge.vercel.app',
    bullets: [
      'Developed a LeetCode-style coding practice judge tailored for Java Object-Oriented Programming problems.',
      'Structured problem statements, test-case validation flows, and instant user feedback.',
    ],
  },
  {
    name: 'Margway',
    subtitle: 'Vehicle Rental Platform',
    tech: 'HTML5, CSS3, JavaScript',
    liveLabel: 'project-margway.vercel.app',
    url: 'https://project-margway.vercel.app',
    bullets: [
      'Built a responsive vehicle rental web platform supporting fleet browsing, booking workflows, user authentication, and billing.',
    ],
  },
  {
    name: 'Risk Umbrella',
    subtitle: 'Disaster Coverage & Gap Simulator',
    tech: 'JavaScript, HTML5, CSS3',
    liveLabel: 'github.com/duwarkagupta123-maker/Risk-Umbrella',
    url: `${GITHUB_URL}/Risk-Umbrella`,
    bullets: [
      'Created an interactive risk simulator that surfaces hidden coverage gaps across flood, theft, and disability scenarios.',
    ],
  },
];

export default function ResumePage({ onBackToPortfolio }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: EASE_EXPO }}
      className="pt-24 sm:pt-28 pb-16 px-4 sm:px-8 max-w-4xl mx-auto space-y-6 print:pt-0 print:pb-0 print:px-0 print:space-y-0 print:max-w-none"
    >
      {/* Top Action Bar (hidden when printing) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4">
        <Magnetic>
          <button
            onClick={onBackToPortfolio}
            className="px-5 py-2.5 rounded-full theme-card hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider transition flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </button>
        </Magnetic>

        <div className="flex items-center gap-2.5">
          <Magnetic>
            <a
              href="./Duwarka_Gupta_Resume.pdf"
              download="Duwarka_Gupta_Resume.pdf"
              className="px-6 py-2.5 rounded-full theme-accent-bg text-xs font-mono font-semibold uppercase tracking-wider transition flex items-center gap-2 shadow-lg"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </Magnetic>

          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-full theme-card hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider transition flex items-center gap-1.5"
            title="Print Resume"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {/* Crisp A4/Letter Professional Resume Sheet */}
      <article className="resume-sheet bg-white text-[#111827] rounded-2xl shadow-2xl border border-slate-200 px-6 py-8 sm:px-12 sm:py-11 print:shadow-none print:border-none print:rounded-none print:p-0">
        {/* Header */}
        <header className="resume-header text-center border-b-2 border-[#111827] pb-4 mb-5">
          <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight text-[#0F172A] leading-tight">
            DUWARKA GUPTA
          </h1>
          <p className="text-[13.5px] font-medium text-[#334155] mt-0.5">
            Full-Stack Developer &amp; Computer Science Undergraduate
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12px] text-[#334155] mt-2">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#0145F2] underline-offset-2 hover:underline">
              {CONTACT_EMAIL}
            </a>
            <span className="text-slate-400">|</span>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-[#0145F2] underline-offset-2 hover:underline">
              github.com/{GITHUB_USERNAME}
            </a>
            <span className="text-slate-400">|</span>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-[#0145F2] underline-offset-2 hover:underline">
              linkedin.com/in/{LINKEDIN_USERNAME}
            </a>
            <span className="text-slate-400">|</span>
            <a href={LEETCODE_URL} target="_blank" rel="noreferrer" className="hover:text-[#0145F2] underline-offset-2 hover:underline">
              leetcode.com/u/{LEETCODE_USERNAME}
            </a>
            <span className="text-slate-400">|</span>
            <a href="https://duwarkadev.vercel.app" target="_blank" rel="noreferrer" className="hover:text-[#0145F2] underline-offset-2 hover:underline">
              duwarkadev.vercel.app
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0145F2] border-b border-slate-300 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-[13.5px] leading-[1.52] text-[#1E293B]">
            Computer Science &amp; Engineering student at Chitkara University with hands-on experience building full-stack web applications, RESTful APIs, and interactive user interfaces using React, JavaScript, Java, Python, and SQL. Focused on clean architecture, responsive design, and shipping production-ready projects.
          </p>
        </section>

        {/* Education */}
        <section className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0145F2] border-b border-slate-300 pb-1 mb-2">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <div>
              <h3 className="text-[14.5px] font-bold text-[#0F172A]">Chitkara University</h3>
              <p className="text-[13.5px] text-[#334155]">
                Bachelor of Engineering (B.E.) in Computer Science &amp; Engineering
              </p>
            </div>
            <span className="text-[12.5px] font-medium text-[#475569]">India</span>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0145F2] border-b border-slate-300 pb-1 mb-2">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-[13.5px] leading-[1.48] text-[#1E293B]">
            <p>
              <strong className="text-[#0F172A]">Languages:</strong> JavaScript (ES6+), Java (OOPS), Python, TypeScript, SQL, HTML5, CSS3
            </p>
            <p>
              <strong className="text-[#0F172A]">Frameworks &amp; Libraries:</strong> React, Next.js, Tailwind CSS, Node.js, Express, Framer Motion, Streamlit, Puppeteer
            </p>
            <p>
              <strong className="text-[#0F172A]">Databases &amp; Tools:</strong> MySQL, PostgreSQL, MongoDB, Redis, Git, GitHub, Vercel, Vite, Linux CLI
            </p>
            <p>
              <strong className="text-[#0F172A]">Core Competencies:</strong> Data Structures &amp; Algorithms (DSA), DBMS, RESTful APIs, Responsive UI/UX
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-5">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0145F2] border-b border-slate-300 pb-1 mb-2.5">
            Projects
          </h2>
          <div className="resume-projects space-y-3.5">
            {RESUME_PROJECTS.map((proj) => (
              <div key={proj.name} className="resume-project-item">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <div className="text-[14px] text-[#0F172A]">
                    <strong className="font-bold">{proj.name}</strong>
                    <span className="text-[#475569]"> — {proj.subtitle}</span>
                    <span className="text-[12.5px] italic text-[#475569]"> ({proj.tech})</span>
                  </div>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0145F2] hover:underline"
                  >
                    <span>{proj.liveLabel}</span>
                    <ExternalLink className="w-3 h-3 print:hidden" />
                  </a>
                </div>
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[13.2px] leading-[1.46] text-[#334155]">
                  {proj.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements & Certifications */}
        <section>
          <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0145F2] border-b border-slate-300 pb-1 mb-2">
            Achievements &amp; Certifications
          </h2>

          <div className="space-y-2.5 text-[13.2px] leading-[1.42] text-[#1E293B]">
            <div>
              <p className="font-bold text-[#0F172A] mb-1">
                Hackathons{' '}
                <span className="font-normal text-[12px] text-[#475569]">
                  (6 competitions — Thapar University &amp; Chitkara University)
                </span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-0.5 pl-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#0145F2] min-w-[140px]">Hack Helix</span>
                  <span className="text-[#334155]">— Thapar University</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#0145F2] min-w-[140px]">Eclipse 6.0</span>
                  <span className="text-[#334155]">— Thapar University</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#0145F2] min-w-[140px]">FINVASIA Hackathon</span>
                  <span className="text-[#334155]">— Chitkara University</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#0145F2] min-w-[140px]">SIH Internal 2026</span>
                  <span className="text-[#334155]">— Chitkara University</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#0145F2] min-w-[140px]">Neuracode 2.0</span>
                  <span className="text-[#334155]">— Chitkara University</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#0145F2] min-w-[140px]">The Builder&apos;s Theory</span>
                  <span className="text-[#334155]">— Chitkara University</span>
                </div>
              </div>
            </div>

            <div>
              <p className="font-bold text-[#0F172A] mb-1">Certifications</p>
              <div className="space-y-0.5 pl-1">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-semibold text-[#0145F2] min-w-[120px]">Microsoft</span>
                  <span className="text-[#334155]">Azure Fundamentals (AZ-900); Azure AI Fundamentals (AI-900)</span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-semibold text-[#0145F2] min-w-[120px]">DeepLearning.AI</span>
                  <span className="text-[#334155]">AI and Disaster Management</span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-semibold text-[#0145F2] min-w-[120px]">Cisco</span>
                  <span className="text-[#334155]">Apply AI: Analyze Customer Reviews; Introduction to Modern AI</span>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-semibold text-[#0145F2] min-w-[120px]">BID (×5)</span>
                  <span className="text-[#334155]">
                    Natural Disaster Risk, Qualitative &amp; Quantitative Analysis, Climate Change Risk Assessment
                  </span>
                </div>
              </div>
            </div>

            <div className="text-[12.8px] text-[#334155]">
              <strong className="text-[#0F172A]">Problem Solving:</strong> Active DSA &amp; Java OOPS solver on{' '}
              <a href={LEETCODE_URL} target="_blank" rel="noreferrer" className="text-[#0145F2] hover:underline">
                LeetCode (@{LEETCODE_USERNAME})
              </a>{' '}
              · 13+ public repositories on{' '}
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-[#0145F2] hover:underline">
                GitHub
              </a>
              .
            </div>
          </div>
        </section>
      </article>
    </motion.div>
  );
}
