/**
 * شاشة التصويت — اللاعبون يضغطون على اسم المشتبه به
 * مؤقت تصويت يعمل تلقائيًا، ثم تأكيد التصويت لإعلان النتيجة
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, SkipForward, User, Vote } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { CircularTimer } from '../components/CircularTimer';
import { Button, Chip } from '../components/ui';

export function VotingScreen() {
  const { settings, players, votes, castVote, finishVoting } = useGame();

  const total = settings.voteDuration;
  const [remaining, setRemaining] = useState(total);

  // مؤقت التصويت — ينتهي تلقائيًا إلى النتائج
  useEffect(() => {
    if (remaining <= 0) {
      finishVoting(false);
      return;
    }
    const iv = window.setInterval(
      () => setRemaining((r) => Math.max(0, r - 1)),
      1000,
    );
    return () => window.clearInterval(iv);
  }, [remaining, finishVoting]);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  // اللاعب الأكثر اتهامًا حاليًا
  let leaderId: number | null = null;
  let leaderCount = 0;
  for (const [id, c] of Object.entries(votes)) {
    if (c > leaderCount) {
      leaderCount = c;
      leaderId = Number(id);
    }
  }
  const leader = leaderId !== null ? players.find((p) => p.id === leaderId) : undefined;

  return (
    <div className="min-h-dvh px-5 py-8 max-w-2xl mx-auto flex flex-col">
      {/* الترويسة + المؤقت */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-cairo text-3xl font-black text-white">من هو الجاسوس؟</h2>
          <p className="text-sm text-slate-400 mt-1">
            اضغطوا على اسم المشتبه به — يمكن توزيع الأصوات
          </p>
        </div>
        <CircularTimer total={total} remaining={remaining} size={92} stroke={9} urgent={remaining <= 10}>
          <span className={`font-cairo text-xl font-black tabular-nums ${remaining <= 10 ? 'text-rose-300' : 'text-white'}`}>
            {remaining}
          </span>
        </CircularTimer>
      </div>

      {/* الأكثر اتهامًا */}
      <AnimatePresence>
        {leader && (
          <motion.div
            key="leader-chip"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 flex justify-center"
          >
            <Chip icon={Vote} className="text-amber-200">
              الأكثر اتهامًا: {leader.name} ({leaderCount})
            </Chip>
          </motion.div>
        )}
      </AnimatePresence>

      {/* شبكة اللاعبين */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
        {players.map((p) => {
          const count = votes[p.id] ?? 0;
          const isLeader = leaderId === p.id && count > 0;
          return (
            <motion.button
              key={p.id}
              layout
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => castVote(p.id)}
              className={`relative rounded-2xl border p-3.5 flex items-center gap-3 backdrop-blur-xl transition-colors cursor-pointer ${
                isLeader
                  ? 'border-amber-300/50 bg-amber-400/[0.09] shadow-[0_0_30px_-8px_rgba(245,180,60,0.4)]'
                  : 'border-white/10 bg-white/[0.05] hover:bg-white/[0.09]'
              }`}
            >
              <span className="w-10 h-10 rounded-xl grid place-items-center bg-gradient-to-br from-violet-500/25 to-amber-400/20 border border-white/10 shrink-0">
                <User className="w-5 h-5 text-slate-200" />
              </span>
              <span className="flex-1 text-right font-bold text-slate-100 truncate">
                {p.name}
              </span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    className="w-7 h-7 rounded-full grid place-items-center text-sm font-black bg-gradient-to-br from-amber-300 to-amber-500 text-[#221503] shadow"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </motion.div>

      {/* أزرار الإنهاء */}
      <div className="mt-auto space-y-3 pt-2">
        <Button
          variant="primary"
          size="lg"
          icon={CheckCircle2}
          full
          disabled={totalVotes === 0}
          onClick={() => finishVoting(false)}
        >
          تأكيد التصويت
        </Button>
        <Button variant="ghost" size="md" icon={SkipForward} full onClick={() => finishVoting(true)}>
          تخطي — بدون إدانة (يفوز الجاسوس!)
        </Button>
        <p className="text-center text-xs text-slate-500">
          {totalVotes} {totalVotes === 1 ? 'صوت' : 'أصوات'} حتى الآن
        </p>
      </div>
    </div>
  );
}
