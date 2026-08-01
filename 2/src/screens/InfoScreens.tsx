/**
 * شاشتا التعليمات وحول اللعبة — محتوى تعريفي جميل مع خط زمني
 */
import { motion } from 'framer-motion';
import {
  BookOpen,
  Eye,
  HardDrive,
  Info,
  Languages,
  MessagesSquare,
  Play,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Vote,
  WifiOff,
} from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { Button, GlassCard, ScreenHeader } from '../components/ui';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, type: 'spring' as const, stiffness: 140, damping: 18 },
  }),
};

/* ------------------------------ التعليمات ------------------------------ */

const STEPS = [
  {
    icon: Users,
    title: 'اجمعوا اللاعبين',
    desc: 'من 3 إلى 20 لاعبًا. مرّروا الجهاز بينكم، وكل لاعب يكشف بطاقته سرًا دون أن يراها غيره.',
  },
  {
    icon: Eye,
    title: 'الكلمة السرية',
    desc: 'الجميع يحصل على الكلمة نفسها إلا الجاسوس! بطاقته تقول: أنت الجاسوس، حاول معرفة الكلمة.',
  },
  {
    icon: MessagesSquare,
    title: 'وقت الأسئلة',
    desc: 'ابدأوا بأسئلة ذكية حول الكلمة. أجيبوا بإجابات تثبت براءتكم دون كشف الكلمة بالكامل.',
  },
  {
    icon: Vote,
    title: 'التصويت',
    desc: 'عند انتهاء الوقت صوّتوا جماعيًا على اللاعب المشتبه به أكثر.',
  },
  {
    icon: Trophy,
    title: 'إعلان الفائز',
    desc: 'إن وقع الاختيار على الجاسوس فاز المحققون، وإن أفلت الجاسوس فهو الفائز!',
  },
];

export function InstructionsScreen() {
  const { setPhase } = useGame();

  return (
    <div className="min-h-dvh px-5 py-8 max-w-2xl mx-auto">
      <ScreenHeader
        title="كيف تلعب؟"
        subtitle="خمس خطوات وتصبح محققًا محترفًا"
        icon={BookOpen}
        onBack={() => setPhase('menu')}
      />

      <div className="relative">
        {/* الخط الزمني */}
        <span className="absolute top-2 bottom-2 right-[27px] w-px bg-gradient-to-b from-amber-300/40 via-violet-400/30 to-transparent" />

        <div className="space-y-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="flex gap-4 items-start"
            >
              <span className="relative z-10 w-14 h-14 shrink-0 rounded-2xl grid place-items-center bg-gradient-to-br from-amber-400/25 to-violet-500/25 border border-white/10 backdrop-blur-xl">
                <s.icon className="w-6 h-6 text-amber-300" />
              </span>
              <GlassCard className="flex-1 p-4">
                <p className="font-cairo font-bold text-white mb-1">
                  <span className="text-amber-300 ml-1.5">{i + 1}.</span>
                  {s.title}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div custom={6} variants={fadeUp} initial="hidden" animate="show">
        <GlassCard className="mt-6 p-5 border-amber-300/20">
          <p className="font-bold text-amber-200 mb-2 inline-flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            نصائح المحترفين
          </p>
          <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside marker:text-amber-300">
            <li>الجاسوس الذكي يسأل أكثر مما يجيب، ويستمع جيدًا.</li>
            <li>إجابات العموميين المبالغ فيها تثير الشك — كونوا محددين قليلًا.</li>
            <li>راقبوا من يتهرب من الأسئلة المباشرة.</li>
          </ul>
        </GlassCard>

        <div className="mt-6">
          <Button variant="primary" size="lg" icon={Play} full onClick={() => setPhase('categories')}>
            جاهزون؟ ابدأوا اللعب
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------ حول اللعبة ------------------------------ */

const FEATURES = [
  { icon: WifiOff, label: 'تعمل بدون إنترنت بالكامل' },
  { icon: ShieldCheck, label: 'بدون حسابات أو تسجيل دخول' },
  { icon: HardDrive, label: 'بياناتك محفوظة على جهازك فقط' },
  { icon: Languages, label: 'مصممة للعربية من الصفر' },
];

export function AboutScreen() {
  const { setPhase } = useGame();

  return (
    <div className="min-h-dvh px-5 py-8 max-w-xl mx-auto">
      <ScreenHeader
        title="حول اللعبة"
        icon={Info}
        onBack={() => setPhase('menu')}
      />

      <GlassCard className="p-7 text-center">
        <img
          src="logo.png"
          alt="شعار كشف المستور"
          className="w-24 h-24 rounded-3xl mx-auto mb-4 border border-white/15 shadow-[0_0_45px_-8px_rgba(139,92,246,0.5)] object-cover"
          draggable={false}
        />
        <h3 className="font-cairo text-3xl font-black bg-gradient-to-b from-amber-100 via-amber-400 to-amber-600 bg-clip-text text-transparent mb-2">
          كشف المستور
        </h3>
        <span className="inline-block text-xs font-bold text-violet-200 bg-violet-500/15 border border-violet-300/25 rounded-full px-3 py-1 mb-5">
          الإصدار 1.0
        </span>

        <p className="text-slate-300 leading-relaxed text-sm mb-7">
          لعبة استنتاج اجتماعي عربية للمجالس والتجمعات. كلمة سرية واحدة يعرفها
          الجميع... إلا جاسوسًا متخفيًا بينكم. اسألوا، شكّكوا، وكشفوا المستور
          قبل أن يعرف الجاسوس سرّكم.
        </p>

        <div className="grid grid-cols-2 gap-3 text-right">
          {FEATURES.map((f) => (
            <div
              key={f.label}
              className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3"
            >
              <f.icon className="w-5 h-5 text-amber-300 shrink-0" />
              <span className="text-xs font-semibold text-slate-200 leading-snug">{f.label}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      <p className="mt-6 text-center text-xs text-slate-500">
        صُنعت بحب للمجالس العربية — العبوها مع عائلتكم وأصدقائكم
      </p>
    </div>
  );
}
