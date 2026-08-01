/**
 * بطاقة قلب ثلاثية الأبعاد — تُستخدم في مرحلة كشف البطاقات
 * الوجه الأول: ظهر البطاقة السرية / الوجه الثاني: المحتوى (كلمة أو جاسوس)
 */
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface FlipCardProps {
  /** true = إظهار المحتوى السري */
  revealed: boolean;
  /** وجه البطاقة الخلفي (الظهر) */
  front: ReactNode;
  /** وجه البطاقة الأمامي (المحتوى) */
  back: ReactNode;
  className?: string;
}

export function FlipCard({ revealed, front, back, className }: FlipCardProps) {
  return (
    <div className={className} style={{ perspective: 1500 }}>
      <motion.div
        className="preserve-3d relative w-full h-full"
        animate={{ rotateY: revealed ? 180 : 0 }}
        transition={{ duration: 0.75, ease: [0.25, 0.9, 0.3, 1.08] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* ظهر البطاقة */}
        <div className="backface-hidden absolute inset-0">{front}</div>
        {/* وجه البطاقة (المحتوى) */}
        <div
          className="backface-hidden absolute inset-0"
          style={{ transform: 'rotateY(180deg)' }}
        >
          {back}
        </div>
      </motion.div>
    </div>
  );
}
