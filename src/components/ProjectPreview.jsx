export default function ProjectPreview({ name }) {
  switch (name) {
    case 'ChalkPlus':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-sky-400 font-semibold">CHALKPLUS // CHITKARA</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">Synced ✓</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto font-mono">
            <div className="p-2.5 rounded-xl bg-[#131C31] border border-[#1E293B]">
              <div className="text-[9px] text-slate-400">ATTENDANCE</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">92.4%</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#131C31] border border-[#1E293B]">
              <div className="text-[9px] text-slate-400">NEXT CLASS</div>
              <div className="text-xs font-bold text-white mt-1">DBMS · 11:00</div>
            </div>
          </div>
          <div className="text-[9px] font-mono text-slate-400 flex justify-between">
            <span>React + Express</span>
            <span className="text-[#818CF8]">Puppeteer Sync</span>
          </div>
        </div>
      );

    case 'Risk-Umbrella':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="text-sky-400 font-semibold">RISK_UMBRELLA // SIM</span>
            <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300">2 Gaps Found</span>
          </div>
          <div className="space-y-2 my-auto">
            {[
              { label: 'Flood Cover', pct: '85%', color: 'bg-emerald-400' },
              { label: 'Theft Shield', pct: '45%', color: 'bg-amber-400' },
              { label: 'Disability', pct: '20%', color: 'bg-rose-400' },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-slate-300">
                  <span>{bar.label}</span>
                  <span>{bar.pct}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className={`h-full rounded-full ${bar.color}`} style={{ width: bar.pct }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'project-margway':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="text-emerald-400 font-semibold">MARGWAY // FLEET</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">Instant Book</span>
          </div>
          <div className="rounded-xl bg-[#131C31] border border-[#1E293B] p-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-display font-bold text-white">Sedan GT · Auto</div>
              <div className="text-[10px] font-mono text-slate-400 mt-0.5">4 Seats · Insured</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-mono font-bold text-[#38BDF8]">₹1,499/d</div>
              <div className="mt-1 px-2 py-0.5 rounded bg-[#6366F1] text-[9px] font-mono text-white">
                Book →
              </div>
            </div>
          </div>
          <div className="flex gap-1.5 text-[9px] font-mono text-slate-400">
            <span className="px-2 py-0.5 rounded bg-slate-800/80">Auth ✓</span>
            <span className="px-2 py-0.5 rounded bg-slate-800/80">Billing ✓</span>
            <span className="px-2 py-0.5 rounded bg-slate-800/80">24/7 Support</span>
          </div>
        </div>
      );

    case 'CodeKaro':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between font-mono select-none">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-[#818CF8] font-semibold">CodeKaro.java</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">Accepted ✓</span>
          </div>
          <div className="rounded-xl bg-[#131C31] border border-[#1E293B] p-2.5 text-[10px] leading-relaxed text-slate-300">
            <div>
              <span className="text-[#818CF8]">class</span> <span className="text-sky-300">Solution</span> {'{'}
            </div>
            <div className="pl-3">
              <span className="text-[#818CF8]">public int</span> solve(int[] n) {'{'}
            </div>
            <div className="pl-6 text-emerald-300">return n.length * 2;</div>
            <div className="pl-3">{'}'}</div>
            <div>{'}'}</div>
          </div>
          <div className="text-[9px] text-slate-400 flex justify-between">
            <span>Runtime: 1ms</span>
            <span className="text-emerald-400">12/12 Tests Passed</span>
          </div>
        </div>
      );

    case 'veda-vigil':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-sky-400 font-semibold">VEDA_VIGIL // LIVE</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              99.9% UP
            </span>
          </div>
          <svg viewBox="0 0 220 56" className="w-full h-14">
            <polyline
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="4,36 28,36 40,16 54,48 68,26 84,36 116,36 130,10 144,44 158,28 176,36 216,36"
            />
          </svg>
          <div className="flex justify-between text-[9px] font-mono text-slate-400">
            <span>Latency: 14ms</span>
            <span>Nodes: 8 Active</span>
          </div>
        </div>
      );

    case 'finvasia-hackathon':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#818CF8] font-semibold">FINVASIA // HACK</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">+14.8%</span>
          </div>
          <svg viewBox="0 0 220 56" className="w-full h-14">
            <polyline
              fill="none"
              stroke="#34D399"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="6,46 38,38 72,41 105,26 140,30 175,14 214,8"
            />
          </svg>
          <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
            <div className="px-2 py-1 rounded bg-[#131C31] text-slate-300">NIFTY · 24,810</div>
            <div className="px-2 py-1 rounded bg-[#131C31] text-sky-300">FinTech MVP</div>
          </div>
        </div>
      );

    case 'calculator-with-python':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between font-mono select-none">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-amber-300 font-semibold">app.py · Streamlit</span>
            <span className="text-slate-400">Python 3</span>
          </div>
          <div className="rounded-xl bg-[#131C31] border border-[#1E293B] p-3 flex items-center justify-between">
            <span className="text-xs text-slate-400">128 × 4.5</span>
            <span className="text-lg font-bold text-emerald-400">= 576.0</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 text-[10px] text-center text-slate-300">
            <span className="py-1 rounded bg-slate-800">+</span>
            <span className="py-1 rounded bg-slate-800">−</span>
            <span className="py-1 rounded bg-slate-800">×</span>
            <span className="py-1 rounded bg-[#6366F1] text-white">=</span>
          </div>
        </div>
      );

    case 'Movie-website-ui':
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-sky-400 font-semibold">CINEMA // UI</span>
            <span className="px-2 py-0.5 rounded-full bg-[#6366F1]/25 text-[#818CF8]">4K Stream</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {['SCI-FI', 'THRILLER', 'ACTION'].map((genre) => (
              <div
                key={genre}
                className="h-16 rounded-lg bg-[#131C31] border border-[#1E293B] p-2 flex flex-col justify-between"
              >
                <span className="w-4 h-4 rounded-full bg-[#6366F1]/30 flex items-center justify-center text-[8px] text-white">
                  ▶
                </span>
                <span className="text-[8px] font-mono text-slate-300">{genre}</span>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-[#0B1120] p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-emerald-400 font-semibold">FARMSPHERE // AGRI</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">Optimal</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto font-mono text-[10px]">
            <div className="p-2.5 rounded-xl bg-[#131C31] border border-[#1E293B]">
              <div className="text-slate-400 text-[9px]">MOISTURE</div>
              <div className="text-sm font-bold text-sky-400 mt-0.5">68%</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#131C31] border border-[#1E293B]">
              <div className="text-slate-400 text-[9px]">YIELD IDX</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">9.2/10</div>
            </div>
          </div>
        </div>
      );
  }
}
