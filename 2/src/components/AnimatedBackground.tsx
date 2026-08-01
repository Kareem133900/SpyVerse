/**
 * الخلفية المتحركة — سديم متحرك + نجوم متلألئة + شبكة ضوئية
 * تعمل خلف كل شاشات اللعبة
 */
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../hooks/useGame';

interface Star {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
}

export function AnimatedBackground() {
  const { settings } = useGame();

  // توليد نجوم عشوائية مرة واحدة
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: 42 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 1 + Math.random() * 2.2,
        delay: Math.random() * 6,
        duration: 2.5 + Math.random() * 4,
      })),
    [],
  );

  const base = settings.darkMode
    ? 'radial-gradient(120% 120% at 50% 0%, #12102a 0%, #0a0918 45%, #040309 100%)'
    : 'radial-gradient(120% 120% at 50% 0%, #1d1c3f 0%, #141229 45%, #0b0a1c 100%)';

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* الطبقة الأساسية */}
      <div className="absolute inset-0" style={{ background: base }} />

      {/* سديم بنفسجي */}
      <motion.div
        className="absolute -top-40 -right-40 w-[46rem] h-[46rem] rounded-full opacity-[0.22] blur-[110px]"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 65%)' }}
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* سديم ذهبي */}
      <motion.div
        className="absolute -bottom-52 -left-52 w-[42rem] h-[42rem] rounded-full opacity-[0.16] blur-[110px]"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 65%)' }}
        animate={{ x: [0, -50, 40, 0], y: [0, 40, -25, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* سديم سماوي */}
      <motion.div
        className="absolute top-1/3 left-1/4 w-[36rem] h-[36rem] rounded-full opacity-[0.12] blur-[120px]"
        style={{ background: 'radial-gradient(circle, #0891b2 0%, transparent 65%)' }}
        animate={{ x: [0, 45, -45, 0], y: [0, 35, -35, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* نجوم متلألئة */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="star-twinkle absolute rounded-full bg-white"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* شبكة ضوئية خافتة */}
      <div className="bg-grid absolute inset-0 opacity-60" />

      {/* تعتيم حواف سينمائي */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(90% 90% at 50% 45%, transparent 55%, rgba(2,1,8,0.75) 100%)',
        }}
      />
    </div>
  );
}
