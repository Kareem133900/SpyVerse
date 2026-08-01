/**
 * شاشة النتائج — إعلان الفائز، كشف الكلمة والجواسيس، إحصائيات، وأزرار الجولة التالية
 */
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Crown,
  Ghost,
  Home,
  LayoutGrid,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trophy,
  Users,
} from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { Confetti } from '../components/Confetti';
import { Button, Chip, GlassCard } from '../components/ui';

export function ResultsScreen() {
  const {
    winner, votedOutId, players, word, stats, pendingSpyGuess,
    newRound, changeWord, setPhase, play, buzz, submitSpyGuess,
  } = useGame();

  const [guess, setGuess] = useState('');
  const citizensWon = winner === 'citizens';
  const votedOut = votedOutId !== null ? players.find((p) => p.id === votedOutId) : undefined;
  const spies = players.filter((p) => p.isSpy);
  const showSpyGuess = pendingSpyGuess && !!votedOut?.isSpy;

  // صوت الفوز أو الخسارة مرة واحدة عند ظهور الشاشة
  useEffect(() => {
    if (showSpyGuess || winner === null) return;
    play(citizensWon ? 'win' : 'lose');
    buzz(citizensWon ? [60, 40, 60, 40, 120] : [220]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showSpyGuess, winner, citizensWon]);

  // أكثر لاعب لعب دور الجاسوس
  const topSpy = useMemo(() => {
    let best: string | null = null;
    let max = 0;
    for (const [name, s] of Object.entries(stats.players)) {
      if (s.spyTimes > max) {
        max = s.spyTimes;
        best = name;
      }
    }
    return best ? { name: best, count: max } : null;
  }, [stats]);

  // أكثر لاعب فوزًا
  const topWinner = useMemo(() => {
    let best: string | null = null;
    let max = 0;
    for (const [name, s] of Object.entries(stats.players)) {
      if (s.wins > max) {
        max = s.wins;
        best = name;
      }
    }
    return best && max > 0 ? { name: best, count: max } : null;
  }, [stats]);

  return (
    <div className="min-h-dvh flex items-center justify-center px-5 py-8">
      <GlassCard className="relative overflow-hidden w-full max-w-lg p-6 sm:p-8">
        {citizensWon && <Confetti />}

        {showSpyGuess ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative space-y-4"
          >
            <div className="rounded-2xl border border-amber-300/25 bg-amber-400/[0.07] p-5 text-center">
              <p className="text-xs text-slate-400 mb-2">الجاسوس تم التصويت عليه</p>
              <p className="font-cairo text-2xl font-black text-amber-100">
                الآن له فرصة أخيرة لتخمين الكلمة الصحيحة
              </p>
              <p className="mt-2 text-sm text-slate-300">
                إذا أصاب التخمين، يفوز الجواسيس؛ وإلا يفوز المحققون.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <input
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && guess.trim()) submitSpyGuess(guess);
                }}
                dir="rtl"
                placeholder="اكتب الكلمة الصحيحة..."
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-right text-slate-100 outline-none focus:border-amber-300/60"
              />
              <Button
                variant="primary"
                full
                onClick={() => submitSpyGuess(guess)}
                disabled={!guess.trim()}
              >
                تأكيد التخمين
              </Button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* رأس النتيجة */}
            <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 170, damping: 14 }}
          className="relative flex flex-col items-center text-center"
        >
          <span
            className={`w-20 h-20 rounded-3xl grid place-items-center border mb-4 ${
              citizensWon
                ? 'bg-gradient-to-br from-amber-300/25 to-amber-500/25 border-amber-300/40 shadow-[0_0_40px_-6px_rgba(245,180,60,0.5)]'
                : 'bg-gradient-to-br from-rose-500/25 to-red-600/25 border-rose-300/40 shadow-[0_0_40px_-6px_rgba(244,63,94,0.5)]'
            }`}
          >
            {citizensWon ? (
              <Trophy className="w-10 h-10 text-amber-300" />
            ) : (
              <Ghost className="w-10 h-10 text-rose-300" />
            )}
          </span>

          <h2
            className={`font-cairo text-4xl font-black mb-2 ${
              citizensWon
                ? 'bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent'
                : 'text-rose-200'
            }`}
          >
            {citizensWon ? 'انكشف المستور!' : 'هرب الجاسوس!'}
          </h2>
          <p className="text-slate-300 mb-1">
            {citizensWon ? 'المحققون انتصروا بنجاح' : 'أفلت الجاسوس وانتصر عليكم'}
          </p>
          <p className="text-sm text-slate-500 mb-6">
            {votedOut
              ? `وقع الاختيار على ${votedOut.name} — ${votedOut.isSpy ? 'وكان فعلًا الجاسوس!' : 'وكان بريئًا للأسف'}`
              : 'لم تتم إدانة أي لاعب'}
          </p>
        </motion.div>

        {/* كشف الكلمة والجواسيس */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="relative space-y-3 mb-6"
        >
          <div className="rounded-2xl border border-amber-300/25 bg-amber-400/[0.07] p-4 text-center">
            <p className="text-xs text-slate-400 mb-1">الكلمة الصحيحة كانت</p>
            <p className="font-cairo text-3xl font-black bg-gradient-to-b from-amber-100 to-amber-400 bg-clip-text text-transparent">
              {word}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {spies.map((s) => (
              <Chip key={s.id} icon={Ghost} className="text-rose-200 border-rose-300/25">
                الجاسوس: {s.name}
              </Chip>
            ))}
            <Chip icon={Users} className="text-slate-300">
              المحققون: {players.length - spies.length}
            </Chip>
          </div>
        </motion.div>

        {/* إحصائيات */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative mb-6"
        >
          <div className="grid grid-cols-3 gap-2.5 mb-3">
            {[
              { label: 'جولات لُعبت', value: stats.roundsPlayed },
              { label: 'فوز المحققين', value: stats.citizensWins },
              { label: 'فوز الجاسوس', value: stats.spyWins },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center"
              >
                <p className="font-cairo text-2xl font-black text-white tabular-nums">{s.value}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {topSpy && (
              <Chip icon={Ghost} className="text-violet-200">
                الأكثر تجسسًا: {topSpy.name} ({topSpy.count})
              </Chip>
            )}
            {topWinner && (
              <Chip icon={Crown} className="text-amber-200">
                الأكثر فوزًا: {topWinner.name} ({topWinner.count})
              </Chip>
            )}
          </div>
        </motion.div>

        {/* أزرار ما بعد الجولة */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="relative grid grid-cols-2 gap-2.5"
        >
          <Button variant="primary" icon={RotateCcw} onClick={newRound}>
            إعادة الجولة
          </Button>
          <Button variant="glass" icon={RefreshCw} onClick={changeWord}>
            تغيير الكلمات
          </Button>
          <Button variant="glass" icon={LayoutGrid} onClick={() => setPhase('categories')}>
            تصنيف جديد
          </Button>
          <Button variant="glass" icon={Home} onClick={() => setPhase('menu')}>
            القائمة الرئيسية
          </Button>
        </motion.div>

            {citizensWon && (
              <p className="relative mt-5 text-center text-xs text-amber-200/70 inline-flex w-full justify-center items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                أحسنتم أيها المحققون — عيونكم لا تخطئ
              </p>
            )}
          </>
        )}
      </GlassCard>
    </div>
  );
}
