/**
 * شاشة التصنيفات — شبكة بطاقات ملونة، كل تصنيف 100+ كلمة
 */
import { motion } from 'framer-motion';
import { LayoutGrid, Shuffle } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useGame } from '../hooks/useGame';
import { ScreenHeader } from '../components/ui';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};
const item = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 160, damping: 18 } },
};

export function CategoriesScreen() {
  const { setPhase, selectCategory, play } = useGame();

  const handleSelect = (id: string) => {
    play('click');
    selectCategory(id);
  };

  return (
    <div className="min-h-dvh px-5 py-8 max-w-3xl mx-auto">
      <ScreenHeader
        title="التصنيفات"
        subtitle="اختر عالم الكلمات لهذه الجولة"
        icon={LayoutGrid}
        onBack={() => setPhase('menu')}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 gap-3"
      >
        {CATEGORIES.map((c) => (
          <motion.button
            key={c.id}
            variants={item}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(c.id)}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-4 flex flex-col items-center gap-3 cursor-pointer transition-colors hover:bg-white/[0.09] shadow-[0_12px_35px_-16px_rgba(0,0,0,0.8)]"
          >
            {/* وهج علوي خفيف بلون التصنيف */}
            <span className={`absolute -top-10 inset-x-6 h-14 bg-gradient-to-br ${c.gradient} opacity-25 blur-2xl rounded-full`} />
            <span
              className={`relative w-13 h-13 p-3 rounded-2xl bg-gradient-to-br ${c.gradient} grid place-items-center shadow-lg`}
            >
              <c.icon className="w-6 h-6 text-white drop-shadow" strokeWidth={2.2} />
            </span>
            <span className="relative font-cairo font-bold text-slate-100">{c.label}</span>
            <span className="relative text-[11px] text-slate-400">{c.words.length}+ كلمة</span>
          </motion.button>
        ))}
      </motion.div>

      <p className="mt-6 text-center text-xs text-slate-500 inline-flex items-center gap-1.5 w-full justify-center">
        <Shuffle className="w-3.5 h-3.5 text-amber-300" />
        التصنيف العشوائي يسحب كلمات من كل التصنيفات مجتمعة
      </p>
    </div>
  );
}
