/**
 * قصاصات احتفال ملونة تتساقط عند فوز المحققين
 * تُوضع داخل حاوية relative مع overflow-hidden
 */
import { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#fcd34d', '#f472b6', '#a78bfa', '#34d399', '#38bdf8', '#fb923c', '#f87171'];

interface Piece {
  left: number;
  delay: number;
  duration: number;
  color: string;
  width: number;
  height: number;
  rotate: number;
  drift: number;
  round: boolean;
}

export function Confetti({ count = 34 }: { count?: number }) {
  const pieces = useMemo<Piece[]>(
    () =>
      Array.from({ length: count }, (_, i) => {
        const round = Math.random() > 0.55;
        const w = 6 + Math.random() * 7;
        return {
          left: Math.random() * 100,
          delay: Math.random() * 0.8,
          duration: 2.4 + Math.random() * 1.6,
          color: COLORS[i % COLORS.length],
          width: w,
          height: round ? w : w * 0.45,
          rotate: 180 + Math.random() * 360,
          drift: (Math.random() - 0.5) * 90,
          round,
        };
      }),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          className="absolute"
          style={{
            left: `${p.left}%`,
            top: -24,
            width: p.width,
            height: p.height,
            backgroundColor: p.color,
            borderRadius: p.round ? '50%' : 2,
          }}
          animate={{
            y: [0, 560],
            x: [0, p.drift],
            rotate: [0, p.rotate],
            opacity: [1, 1, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
            repeat: 1,
          }}
        />
      ))}
    </div>
  );
}
