/**
 * شاشة إعداد اللاعبين — تعديل العدد والأسماء ثم بدء توزيع البطاقات
 */
import { motion } from 'framer-motion';
import { Ghost, Play, Repeat, User, Users } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { defaultPlayerName } from '../utils/format';
import { Button, Chip, GlassCard, ScreenHeader, Stepper } from '../components/ui';

export function SetupScreen() {
  const {
    settings, updateSettings, names, setNameAt,
    category, setPhase, startGame,
  } = useGame();

  const count = settings.playerCount;

  return (
    <div className="min-h-dvh px-5 py-8 max-w-2xl mx-auto">
      <ScreenHeader
        title="فريق المحققين"
        subtitle="أدخلوا الأسماء أو العبوا بالأسماء الجاهزة"
        icon={Users}
        onBack={() => setPhase('categories')}
      />

      {/* التصنيف المختار + عدد اللاعبين */}
      <GlassCard className="p-4 mb-5 flex items-center gap-3 flex-wrap">
        <span className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.gradient} grid place-items-center shrink-0`}>
          <category.icon className="w-5.5 h-5.5 text-white" />
        </span>
        <div className="flex-1 min-w-28">
          <p className="font-cairo font-bold text-white">{category.label}</p>
          <p className="text-xs text-slate-400">التصنيف المختار</p>
        </div>
        <Chip icon={Ghost} className="text-violet-200">
          {settings.spyCount} {settings.spyCount === 1 ? 'جاسوس' : 'جواسيس'}
        </Chip>
        <Button variant="ghost" size="sm" icon={Repeat} onClick={() => setPhase('categories')}>
          تغيير
        </Button>
      </GlassCard>

      {/* عدد اللاعبين */}
      <GlassCard className="p-4 mb-5 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <p className="font-bold text-slate-100">عدد اللاعبين</p>
          <p className="text-xs text-slate-400">من 3 إلى 20</p>
        </div>
        <Stepper
          value={count}
          min={3}
          max={20}
          onChange={(v) => updateSettings({ playerCount: v })}
        />
      </GlassCard>

      {/* الأسماء */}
      <GlassCard className="p-4 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[38dvh] overflow-y-auto fancy-scroll pl-1">
          {Array.from({ length: count }, (_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.4) }}
              className="relative"
            >
              <User className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" />
              <input
                value={names[i] ?? ''}
                onChange={(e) => setNameAt(i, e.target.value)}
                placeholder={defaultPlayerName(i)}
                maxLength={16}
                className="w-full bg-white/[0.05] border border-white/10 rounded-xl pr-10 pl-3 py-3 text-white placeholder:text-slate-500 focus:border-amber-300/60 focus:outline-none focus:ring-2 focus:ring-amber-300/20 transition font-semibold"
              />
            </motion.div>
          ))}
        </div>
      </GlassCard>

      <Button variant="primary" size="lg" icon={Play} full onClick={startGame}>
        توزيع البطاقات
      </Button>

      <p className="mt-3 text-center text-xs text-slate-500">
        سيُخلط ترتيب اللاعبين عشوائيًا قبل التوزيع
      </p>
    </div>
  );
}
