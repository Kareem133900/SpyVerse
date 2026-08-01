/**
 * شاشة الخروج — وداع جميل مع محاولة إغلاق النافذة
 * (المتصفحات تمنع الإغلاق الآلي عادةً، لذا نوفّر زر العودة)
 */
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { EyeOff, Home } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { Button } from '../components/ui';

export function ExitScreen() {
  const { setPhase } = useGame();

  // محاولة إغلاق النافذة (تنجح في بيئات التطبيقات المثبتة أحيانًا)
  useEffect(() => {
    try {
      window.close();
    } catch {
      /* المتصفح يمنع الإغلاق الآلي — طبيعي */
    }
  }, []);

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 150, damping: 16 }}
        className="flex flex-col items-center"
      >
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-28 h-28 rounded-[2rem] grid place-items-center bg-gradient-to-br from-violet-500/25 to-amber-400/20 border border-white/10 mb-7 shadow-[0_0_50px_-10px_rgba(139,92,246,0.5)]"
        >
          <EyeOff className="w-12 h-12 text-amber-300" />
        </motion.span>

        <h2 className="font-cairo text-4xl font-black text-white mb-2.5">إلى اللقاء!</h2>
        <p className="text-slate-400 mb-1.5">شكرًا للعبكم كشف المستور</p>
        <p className="text-sm text-slate-500 mb-9">يمكنكم إغلاق التطبيق الآن... حتى المجلس القادم</p>

        <Button variant="primary" size="lg" icon={Home} onClick={() => setPhase('menu')}>
          العودة للقائمة الرئيسية
        </Button>
      </motion.div>
    </div>
  );
}
