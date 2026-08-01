/**
 * الشاشة الرئيسية — شعار اللعبة + أزرار التنقل
 */
import { motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  Info,
  LayoutGrid,
  Play,
  Power,
  Settings as SettingsIcon,
  TrendingUp,
} from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { Button, Chip } from '../components/ui';
import type { Phase } from '../types';

// حركات دخول متتابعة
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 130, damping: 18 } },
};

interface MenuItem {
  label: string;
  icon: typeof BookOpen;
  phase: Phase;
}

export function MainMenu() {
  const { setPhase, stats, play, buzz } = useGame();

  const items: MenuItem[] = [
    { label: 'التعليمات', icon: BookOpen, phase: 'instructions' },
    { label: 'الإعدادات', icon: SettingsIcon, phase: 'settings' },
    { label: 'التصنيفات', icon: LayoutGrid, phase: 'categories' },
    { label: 'حول اللعبة', icon: Info, phase: 'about' },
    { label: 'خروج', icon: Power, phase: 'exit' },
  ];

  const go = (phase: Phase) => {
    play('click');
    buzz(10);
    setPhase(phase);
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 py-10">
      <motion.div variants={container} initial="hidden" animate="show" className="w-full max-w-md">
        {/* الشعار */}
        <motion.div variants={item} className="relative w-44 h-44 mx-auto mb-6">
          {/* حلقة دوّارة */}
          <motion.span
            className="absolute -inset-3 rounded-[2.6rem] border border-dashed border-amber-300/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute -inset-7 rounded-[3rem] border border-violet-400/15"
            animate={{ rotate: -360 }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          />
          <img
            src="logo.png"
            alt="شعار كشف المستور"
            className="w-full h-full rounded-[2.2rem] border border-white/15 shadow-[0_0_60px_-8px_rgba(139,92,246,0.55)] object-cover"
            draggable={false}
          />
          {/* توهج سفلي */}
          <span className="absolute -bottom-5 inset-x-8 h-10 bg-violet-500/40 blur-2xl rounded-full" />
        </motion.div>

        {/* العنوان */}
        <motion.h1
          variants={item}
          className="font-cairo text-center text-5xl md:text-6xl font-black leading-tight mb-3 bg-gradient-to-b from-amber-100 via-amber-400 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_6px_25px_rgba(245,180,60,0.35)]"
        >
          كشف المستور
        </motion.h1>
        <motion.p variants={item} className="text-center text-slate-400 mb-9">
          من بينكم الجاسوس؟ اكتشفوه قبل فوات الأوان
        </motion.p>

        {/* زر البدء */}
        <motion.div variants={item} className="mb-5">
          <Button variant="primary" size="lg" icon={Play} full onClick={() => go('categories')}>
            ابدأ اللعبة
          </Button>
        </motion.div>

        {/* بقية الأزرار */}
        <div className="space-y-3">
          {items.map(({ label, icon: Icon, phase }) => (
            <motion.button
              key={phase}
              variants={item}
              whileHover={{ x: -5, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => go(phase)}
              className="w-full flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-xl px-5 py-4 transition-colors cursor-pointer shadow-[0_10px_35px_-16px_rgba(0,0,0,0.85)]"
            >
              <span className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-violet-500/25 to-amber-400/25 border border-white/10">
                <Icon className="w-5 h-5 text-amber-300" />
              </span>
              <span className="flex-1 text-right font-bold text-slate-100">{label}</span>
              <ChevronLeft className="w-5 h-5 text-slate-500" />
            </motion.button>
          ))}
        </div>

        {/* إحصائية سريعة */}
        {stats.roundsPlayed > 0 && (
          <motion.div variants={item} className="mt-7 flex justify-center">
            <Chip icon={TrendingUp} className="text-amber-200/90">
              {stats.roundsPlayed} جولة لعبتموها حتى الآن
            </Chip>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
