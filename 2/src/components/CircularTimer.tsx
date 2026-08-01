/**
 * مؤقت دائري متدرج الألوان — يُستخدم في شاشة الجولة وشاشة التصويت
 * يتوهج بالأحمر عند اقتراب انتهاء الوقت
 */
import { useId } from 'react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CircularTimerProps {
  /** إجمالي الثواني */
  total: number;
  /** الثواني المتبقية */
  remaining: number;
  size?: number;
  stroke?: number;
  /** وضع الاستعجال (آخر ثوانٍ) */
  urgent?: boolean;
  children?: ReactNode;
}

export function CircularTimer({
  total,
  remaining,
  size = 250,
  stroke = 13,
  urgent = false,
  children,
}: CircularTimerProps) {
  const gradientId = useId();
  const r = size / 2 - stroke;
  const circumference = 2 * Math.PI * r;
  const fraction = total > 0 ? Math.max(0, remaining / total) : 0;

  return (
    <motion.div
      className="relative"
      style={{ width: size, height: size }}
      animate={urgent ? { scale: [1, 1.03, 1] } : { scale: 1 }}
      transition={urgent ? { duration: 1, repeat: Infinity } : undefined}
    >
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={urgent ? '#fb7185' : '#fcd34d'} />
            <stop offset="55%" stopColor={urgent ? '#ef4444' : '#f59e0b'} />
            <stop offset="100%" stopColor={urgent ? '#b91c1c' : '#8b5cf6'} />
          </linearGradient>
        </defs>

        {/* المسار الخلفي */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth={stroke}
        />

        {/* شريط التقدم المتوهج */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: circumference * (1 - fraction) }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            filter: `drop-shadow(0 0 12px ${urgent ? 'rgba(239,68,68,0.85)' : 'rgba(245,180,60,0.55)'})`,
          }}
        />
      </svg>

      {/* المحتوى في المنتصف */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        {children}
      </div>
    </motion.div>
  );
}
