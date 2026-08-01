/**
 * مكوّنات واجهة أساسية مشتركة — تصميم زجاجي (Glassmorphism) داكن
 * مع حركات ناعمة عبر Framer Motion
 */
import { motion, type HTMLMotionProps } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { ReactNode } from 'react';
import { useGame } from '../hooks/useGame';

/** دمج أسماء الفئات ببساطة */
export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

/* ---------------------------------- زر ---------------------------------- */

type ButtonVariant = 'primary' | 'glass' | 'outline' | 'danger' | 'success' | 'ghost';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  icon?: LucideIcon;
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  /** بدون صوت/اهتزاز النقرة */
  silent?: boolean;
  full?: boolean;
}

export function Button({
  children,
  icon: Icon,
  variant = 'glass',
  size = 'md',
  silent = false,
  full = false,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const { play, buzz } = useGame();

  const variants: Record<ButtonVariant, string> = {
    primary:
      'group text-[#221503] bg-gradient-to-l from-amber-200 via-amber-400 to-amber-500 border border-amber-100/70 shadow-[0_14px_40px_-10px_rgba(245,180,60,0.6)]',
    glass:
      'text-slate-100 bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 backdrop-blur-xl shadow-[0_10px_35px_-14px_rgba(0,0,0,0.8)]',
    outline:
      'text-amber-200 bg-amber-400/[0.06] hover:bg-amber-400/[0.14] border border-amber-300/30',
    danger:
      'text-rose-50 bg-gradient-to-l from-rose-500/80 to-red-600/80 border border-rose-200/30 shadow-[0_12px_35px_-12px_rgba(244,63,94,0.55)]',
    success:
      'text-emerald-950 bg-gradient-to-l from-emerald-300 to-teal-400 border border-emerald-100/60 shadow-[0_12px_35px_-12px_rgba(52,211,153,0.55)]',
    ghost:
      'text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2.5 rounded-xl gap-2',
    md: 'text-base px-5 py-3.5 rounded-2xl gap-2.5',
    lg: 'text-lg px-7 py-4 rounded-2xl gap-3',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={cx(
        'relative inline-flex items-center justify-center font-bold select-none overflow-hidden cursor-pointer disabled:opacity-40 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        full && 'w-full',
        className,
      )}
      onClick={(e) => {
        if (!silent) {
          play('click');
          buzz(10);
        }
        onClick?.(e);
      }}
      {...rest}
    >
      {/* لمعان يمر على الزر الأساسي عند التحويم */}
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-l from-transparent via-white/50 to-transparent skew-x-12" />
      )}
      {Icon && <Icon className="w-5 h-5 shrink-0" strokeWidth={2.4} />}
      <span className="relative">{children}</span>
    </motion.button>
  );
}

/* ------------------------------ بطاقة زجاجية ------------------------------ */

export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        'relative rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-2xl',
        'shadow-[0_25px_70px_-25px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)]',
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ------------------------------ شارة صغيرة ------------------------------ */

export function Chip({
  icon: Icon,
  children,
  className,
}: {
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06]',
        'backdrop-blur-xl px-3.5 py-1.5 text-sm font-semibold text-slate-200',
        className,
      )}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </span>
  );
}

/* ------------------------------ مفتاح تبديل ------------------------------ */

export function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      dir="ltr"
      className={cx(
        'relative w-14 h-8 rounded-full border transition-colors duration-300 shrink-0 cursor-pointer',
        checked
          ? 'bg-gradient-to-l from-amber-400 to-amber-500 border-amber-200/60 shadow-[0_0_18px_rgba(245,180,60,0.45)]'
          : 'bg-white/[0.07] border-white/15',
      )}
    >
      <motion.span
        animate={{ x: checked ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className={cx(
          'absolute top-1 left-1 w-6 h-6 rounded-full shadow-md',
          checked ? 'bg-white' : 'bg-slate-400',
        )}
      />
    </button>
  );
}

/* ------------------------------ عدّاد + و - ------------------------------ */

export function Stepper({
  value,
  min,
  max,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const btn =
    'w-11 h-11 rounded-xl border border-white/10 bg-white/[0.07] hover:bg-white/[0.14] grid place-items-center text-amber-300 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer';
  return (
    <div className="flex items-center gap-4" dir="ltr">
      <motion.button
        whileTap={{ scale: 0.88 }}
        className={btn}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="زيادة"
      >
        <Plus className="w-5 h-5" />
      </motion.button>
      <span className="font-cairo text-3xl font-black text-white w-12 text-center tabular-nums">
        {value}
      </span>
      <motion.button
        whileTap={{ scale: 0.88 }}
        className={btn}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="إنقاص"
      >
        <Minus className="w-5 h-5" />
      </motion.button>
    </div>
  );
}

/* ------------------------------ خيارات مقسمة ------------------------------ */

export function Segmented<T extends number | string>({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: T; label: string; disabled?: boolean }>;
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <motion.button
            key={String(opt.value)}
            whileTap={{ scale: 0.93 }}
            onClick={() => !opt.disabled && onChange(opt.value)}
            disabled={opt.disabled}
            className={cx(
              'px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 cursor-pointer',
              active
                ? 'bg-gradient-to-l from-amber-300 to-amber-500 text-[#221503] border-amber-100/60 shadow-[0_8px_25px_-8px_rgba(245,180,60,0.65)]'
                : 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/[0.1]',
              opt.disabled && 'opacity-30 pointer-events-none',
            )}
          >
            {opt.label}
          </motion.button>
        );
      })}
    </div>
  );
}

/* ------------------------------ ترويسة شاشة ------------------------------ */

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  icon: Icon,
}: {
  title: string;
  subtitle?: string;
  onBack: () => void;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        onClick={onBack}
        aria-label="رجوع"
        className="w-11 h-11 rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl grid place-items-center text-slate-200 hover:bg-white/[0.12] transition-colors cursor-pointer"
      >
        <ArrowRight className="w-5 h-5" />
      </motion.button>
      <div className="flex-1">
        <h2 className="font-cairo text-2xl font-black text-white leading-tight">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
      </div>
      {Icon && (
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400/20 to-violet-500/20 border border-white/10 grid place-items-center">
          <Icon className="w-5 h-5 text-amber-300" />
        </div>
      )}
    </div>
  );
}

/* ------------------------------ نقاط التقدم ------------------------------ */

export function ProgressDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5 flex-wrap">
      {Array.from({ length: total }, (_, i) => (
        <motion.span
          key={i}
          animate={{
            scale: i === current ? 1.35 : 1,
            opacity: i <= current ? 1 : 0.3,
          }}
          className={cx(
            'w-2 h-2 rounded-full transition-colors',
            i < current ? 'bg-amber-300' : i === current ? 'bg-amber-400' : 'bg-slate-500',
          )}
        />
      ))}
    </div>
  );
}
