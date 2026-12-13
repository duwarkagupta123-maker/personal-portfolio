import { useRef } from 'react';
import { motion } from 'framer-motion';
import { GripHorizontal } from 'lucide-react';

const DRAG_ITEMS = [
  { label: 'React 18', tag: 'Frontend', color: 'text-sky-600 dark:text-sky-300 border-sky-500/30 bg-sky-500/10' },
  { label: 'JavaScript', tag: 'JavaScript', color: 'text-amber-600 dark:text-amber-300 border-amber-500/30 bg-amber-500/10' },
  { label: 'Python', tag: 'Python', color: 'text-emerald-600 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10' },
  { label: 'Java OOPS', tag: 'Full-Stack', color: 'text-rose-600 dark:text-rose-300 border-rose-500/30 bg-rose-500/10' },
  { label: 'Tailwind CSS', tag: 'Frontend', color: 'text-cyan-600 dark:text-cyan-300 border-cyan-500/30 bg-cyan-500/10' },
  { label: 'Framer Motion', tag: 'Frontend', color: 'text-[#4F46E5] dark:text-[#818CF8] border-[#6366F1]/30 bg-[#6366F1]/10' },
  { label: 'Node.js', tag: 'Full-Stack', color: 'text-lime-600 dark:text-lime-300 border-lime-500/30 bg-lime-500/10' },
  { label: 'Streamlit', tag: 'Python', color: 'text-pink-600 dark:text-pink-300 border-pink-500/30 bg-pink-500/10' },
];

export default function DraggableToolkit({ onSelectCategory }) {
  const constraintsRef = useRef(null);

  return (
    <div className="theme-card rounded-3xl p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest theme-muted">
          <GripHorizontal className="w-4 h-4 text-[#6366F1]" />
          <span>Interactive Playground · Drag icons around</span>
        </div>
        <span className="font-hand text-lg text-[#4F46E5] dark:text-[#38BDF8]">
          click any to explore projects ↗
        </span>
      </div>

      <div
        ref={constraintsRef}
        className="relative min-h-[84px] rounded-2xl border border-dashed theme-border p-3.5 flex flex-wrap items-center justify-center gap-2.5 overflow-hidden"
      >
        {DRAG_ITEMS.map((item, idx) => (
          <motion.button
            key={item.label}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.25}
            whileHover={{ scale: 1.08, y: -2 }}
            whileDrag={{ scale: 1.14, rotate: idx % 2 === 0 ? 4 : -4, zIndex: 20 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelectCategory(item.tag)}
            className={`px-4 py-2 rounded-full border font-mono text-xs font-semibold cursor-grab active:cursor-grabbing shadow-sm select-none ${item.color}`}
          >
            {item.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
