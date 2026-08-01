/**
 * شاشة الجولة — مؤقت دائري متوهج + اختيار اللاعب الذي يبدأ الكلام
 * عند انتهاء الوقت تُطلق صفارة وتنتقل اللعبة للتصويت تلقائيًا
 */
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Dices, MessagesSquare, Play, Timer, Vote } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { formatTime } from '../utils/format';
import { CircularTimer } from '../components/CircularTimer';
import { Button, Chip } from '../components/ui';

export function RoundScreen() {
  const {
    settings, players, startingId, pickStarter,
    startVoting, play, buzz, category,
  } = useGame();

  const total = settings.roundDuration;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);

  const urgent = running && remaining <= 10 && remaining > 0;
  const starter = players.find((p) => p.id === startingId);

  // عدّاد الثواني + إنهاء الجولة عند الصفر
  useEffect(() => {
    if (!running) return;
    if (remaining <= 0) {
      setRunning(false);
      play('alarm');
      buzz([140, 70, 260]);
      const t = window.setTimeout(() => startVoting(), 850);
      return () => window.clearTimeout(t);
    }
    const iv = window.setInterval(
      () => setRemaining((r) => Math.max(0, r - 1)),
      1000,
    );
    return () => window.clearInterval(iv);
  }, [running, remaining, play, buzz, startVoting]);

  // نبضات الثواني الأخيرة
  useEffect(() => {
    if (running && remaining > 0 && remaining <= 5) {
      play('tick');
      buzz(12);
    }
  }, [remaining, running, play, buzz]);

  /** بدء العد التنازلي */
  const start = () => {
    setRemaining(total);
    setRunning(true);
    play('alarm');
    buzz(40);
  };

  /** إنهاء مبكر مع تأكيد بسيط عبر الانتقال المباشر */
  const finishEarly = () => {
    play('alarm');
    buzz([60, 40, 120]);
    startVoting();
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md flex flex-col items-center"
      >
        <Chip icon={category.icon} className="mb-5">
          تحدّثوا عن: {category.label}
        </Chip>

        <h2 className="font-cairo text-3xl font-black text-white mb-1.5">
          {running ? 'وقت النقاش!' : 'جاهزون للأسئلة؟'}
        </h2>
        <p className="text-sm text-slate-400 mb-7 text-center">
          {running
            ? 'اسألوا وشكّكوا... لكن لا تكشفوا الكلمة'
            : 'عند الضغط يبدأ العد — تذكّروا: بينكم جاسوس'}
        </p>

        {/* المؤقت الدائري */}
        <CircularTimer total={total} remaining={remaining} urgent={urgent} size={260}>
          <span
            className={`font-cairo text-6xl font-black tabular-nums ${
              urgent ? 'text-rose-300' : 'text-white'
            }`}
          >
            {formatTime(remaining)}
          </span>
          <span className="text-xs text-slate-400 inline-flex items-center gap-1">
            <Timer className="w-3.5 h-3.5" />
            الوقت المتبقي
          </span>
        </CircularTimer>

        {/* اللاعب الذي يبدأ الكلام */}
        {starter && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-7 w-full rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-4 flex items-center gap-3"
          >
            <span className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-amber-400/25 to-violet-500/25 border border-white/10 shrink-0">
              <MessagesSquare className="w-5 h-5 text-amber-300" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-400">يبدأ الكلام</p>
              <p className="font-cairo font-bold text-white truncate">{starter.name}</p>
            </div>
            <Button
              size="sm"
              variant="outline"
              icon={Dices}
              onClick={() => {
                pickStarter();
                buzz(15);
              }}
              silent
            >
              تغيير
            </Button>
          </motion.div>
        )}

        {/* أزرار التحكم */}
        <div className="mt-7 w-full space-y-3">
          {!running ? (
            <Button variant="primary" size="lg" icon={Play} full onClick={start}>
              ابدأ العد التنازلي
            </Button>
          ) : (
            <Button variant="danger" size="lg" icon={Vote} full onClick={finishEarly}>
              إنهاء الجولة والتصويت
            </Button>
          )}
          {!running && remaining < total && remaining > 0 && (
            <Button variant="glass" size="md" full onClick={finishEarly}>
              انتقال للتصويت الآن
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
