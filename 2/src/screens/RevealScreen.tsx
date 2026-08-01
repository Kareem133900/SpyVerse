/**
 * شاشة كشف البطاقات — كل لاعب يستلم الجهاز ويكشف بطاقته سرًا
 * مع حركة قلب ثلاثية الأبعاد، ثم يسلّم الجهاز للاعب التالي
 */
import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Ghost, Shuffle, Smartphone, Sparkles } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { Button, Chip, ProgressDots } from '../components/ui';
import { FlipCard } from '../components/FlipCard';

/** ظهر البطاقة (مخفي) */
function CardBack() {
  return (
    <div className="w-full h-full rounded-[2rem] p-[2.5px] bg-gradient-to-br from-amber-300/60 via-violet-500/50 to-amber-300/60 shadow-[0_0_55px_-10px_rgba(139,92,246,0.5)]">
      <div className="relative w-full h-full rounded-[calc(2rem-2.5px)] bg-[#0b0a1e] overflow-hidden flex flex-col items-center justify-center gap-5">
        {/* زخرفة دوائر */}
        <span className="absolute -top-16 -right-16 w-44 h-44 rounded-full border border-white/5" />
        <span className="absolute -top-8 -right-8 w-44 h-44 rounded-full border border-white/5" />
        <span className="absolute -bottom-20 -left-20 w-52 h-52 rounded-full border border-white/5" />
        <img
          src="logo.png"
          alt=""
          className="w-24 h-24 rounded-3xl border border-white/10 opacity-95 shadow-[0_0_35px_-5px_rgba(245,180,60,0.4)] object-cover"
          draggable={false}
        />
        <EyeOff className="w-10 h-10 text-amber-300/80" />
        <p className="font-cairo font-black text-xl text-slate-200">بطاقة سرية</p>
        <p className="text-xs text-slate-500">كشف المستور</p>
      </div>
    </div>
  );
}

/** إطار متدرج موحد للمحتوى */
function ContentFrame({ danger, children }: { danger: boolean; children: ReactNode }) {
  return (
    <div
      className={`w-full h-full rounded-[2rem] p-[2.5px] bg-gradient-to-br ${
        danger
          ? 'from-rose-400/70 via-red-500/40 to-rose-400/70 shadow-[0_0_55px_-10px_rgba(244,63,94,0.55)]'
          : 'from-violet-400/60 via-amber-300/40 to-violet-400/60 shadow-[0_0_55px_-10px_rgba(139,92,246,0.55)]'
      }`}
    >
      <div className="relative w-full h-full rounded-[calc(2rem-2.5px)] overflow-hidden flex flex-col items-center justify-center gap-4 px-6 text-center">
        {children}
      </div>
    </div>
  );
}

export function RevealScreen() {
  const { players, word, revealIndex, nextReveal, category, play, buzz } = useGame();
  const [showing, setShowing] = useState(false);
  const player = players[revealIndex];

  if (!player) return null;

  /** كشف البطاقة مع الصوت والاهتزاز */
  const reveal = () => {
    play('flip');
    buzz([25, 40, 25]);
    setShowing(true);
  };

  /** إخفاء البطاقة ثم الانتقال للاعب التالي بعد اكتمال حركة القلب */
  const hideAndNext = () => {
    play('hide');
    buzz(15);
    setShowing(false);
    window.setTimeout(() => nextReveal(), 500);
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 py-8">
      {/* التقدم */}
      <div className="mb-6 flex flex-col items-center gap-2.5">
        <Chip icon={Shuffle}>
          اللاعب {revealIndex + 1} من {players.length}
        </Chip>
        <ProgressDots total={players.length} current={revealIndex} />
      </div>

      <AnimatePresence mode="wait">
        {!showing ? (
          /* مرحلة تمرير الجهاز */
          <motion.div
            key="pass"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            className="w-full max-w-sm text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-24 h-24 mx-auto mb-6 rounded-3xl grid place-items-center bg-gradient-to-br from-violet-500/25 to-amber-400/25 border border-white/10"
            >
              <Smartphone className="w-10 h-10 text-amber-300" />
            </motion.div>

            <p className="text-slate-400 mb-1.5">مرّروا الجهاز إلى</p>
            <h2 className="font-cairo text-4xl font-black text-white mb-2">{player.name}</h2>
            <p className="text-sm text-slate-500 mb-8">تأكد أن لا أحد ينظر إلى الشاشة سواك</p>

            <FlipCard
              revealed={false}
              front={<CardBack />}
              back={<div />}
              className="w-[250px] h-[360px] mx-auto mb-8"
            />

            <Button variant="primary" size="lg" icon={Eye} full onClick={reveal}>
              إظهار بطاقتي
            </Button>
          </motion.div>
        ) : (
          /* مرحلة عرض المحتوى */
          <motion.div
            key="show"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            className="w-full max-w-sm text-center"
          >
            <FlipCard
              revealed
              front={<CardBack />}
              back={
                player.isSpy ? (
                  <ContentFrame danger>
                    <div className="absolute inset-0 bg-gradient-to-b from-rose-950/95 via-[#1a0710] to-[#12040b]" />
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.35, type: 'spring', stiffness: 180, damping: 14 }}
                      className="relative flex flex-col items-center gap-4"
                    >
                      <Ghost className="w-20 h-20 text-rose-300 drop-shadow-[0_0_25px_rgba(244,63,94,0.6)]" />
                      <h3 className="font-cairo text-4xl font-black text-rose-100">
                        أنت الجاسوس
                      </h3>
                      <p className="text-rose-200/80 leading-relaxed">
                        حاول معرفة الكلمة من أسئلة اللاعبين وإجاباتهم دون أن ينكشف أمرك
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs text-rose-200/60">
                        <Sparkles className="w-3.5 h-3.5" />
                        تصرّف ببرود واندمج معهم
                      </span>
                    </motion.div>
                  </ContentFrame>
                ) : (
                  <ContentFrame danger={false}>
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/95 via-[#0a091c] to-[#070614]" />
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.35, type: 'spring', stiffness: 180, damping: 14 }}
                      className="relative flex flex-col items-center gap-4"
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] border border-white/10 px-3 py-1 text-xs font-bold text-violet-200">
                        <category.icon className="w-3.5 h-3.5" />
                        {category.label}
                      </span>
                      <p className="text-xs text-slate-400">كلمتك السرية هي</p>
                      <h3 className="font-cairo text-4xl font-black leading-snug bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(245,180,60,0.35)]">
                        {word}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <Eye className="w-3.5 h-3.5" />
                        احفظها... فأنت محقق ولست جاسوسًا
                      </span>
                    </motion.div>
                  </ContentFrame>
                )
              }
              className="w-[270px] h-[420px] mx-auto mb-8"
            />

            <Button variant="glass" size="lg" icon={EyeOff} full onClick={hideAndNext}>
              إخفاء وتسليم الجهاز
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
