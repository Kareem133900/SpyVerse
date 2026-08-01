/**
 * شاشة الإعدادات — عدد اللاعبين والجواسيس والمدد والمؤثرات
 * كل تعديل يُحفظ تلقائيًا في التخزين المحلي
 */
import type { LucideIcon } from 'lucide-react';
import {
  BellRing,
  Ghost,
  Moon,
  RotateCcw,
  Save,
  Settings as SettingsIcon,
  Timer,
  Users,
  Volume2,
  Vote,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useGame } from '../hooks/useGame';
import { Button, GlassCard, ScreenHeader, Segmented, Stepper, Toggle } from '../components/ui';

/** صف إعداد واحد: أيقونة + عنوان + وصف + عنصر التحكم */
function SettingRow({
  icon: Icon,
  title,
  desc,
  children,
}: {
  icon: LucideIcon;
  title: string;
  desc?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-white/5 last:border-0 flex-wrap">
      <span className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-violet-500/20 to-amber-400/20 border border-white/10 shrink-0">
        <Icon className="w-5 h-5 text-amber-300" />
      </span>
      <div className="flex-1 min-w-36">
        <p className="font-bold text-slate-100">{title}</p>
        {desc && <p className="text-xs text-slate-400 mt-0.5">{desc}</p>}
      </div>
      <div>{children}</div>
    </div>
  );
}

export function SettingsScreen() {
  const { settings, updateSettings, resetSettings, setPhase } = useGame();
  const maxSpies = Math.max(1, Math.min(3, settings.playerCount - 2));

  return (
    <div className="min-h-dvh px-5 py-8 max-w-2xl mx-auto">
      <ScreenHeader
        title="الإعدادات"
        subtitle="خصّص اللعبة على ذوق مجلسكم"
        icon={SettingsIcon}
        onBack={() => setPhase('menu')}
      />

      <GlassCard className="px-5 py-2 mb-5">
        <SettingRow icon={Users} title="عدد اللاعبين" desc="من 3 إلى 20 لاعبًا">
          <Stepper
            value={settings.playerCount}
            min={3}
            max={20}
            onChange={(v) => updateSettings({ playerCount: v })}
          />
        </SettingRow>

        <SettingRow icon={Ghost} title="عدد الجواسيس" desc="من 1 إلى 3 حسب العدد">
          <Segmented
            value={settings.spyCount}
            onChange={(v) => updateSettings({ spyCount: v })}
            options={[
              { value: 1, label: '1' },
              { value: 2, label: '2', disabled: maxSpies < 2 },
              { value: 3, label: '3', disabled: maxSpies < 3 },
            ]}
          />
        </SettingRow>

        <SettingRow icon={Timer} title="مدة الجولة" desc="وقت الأسئلة والنقاش">
          <Segmented
            value={settings.roundDuration}
            onChange={(v) => updateSettings({ roundDuration: v })}
            options={[
              { value: 60, label: 'دقيقة' },
              { value: 120, label: 'دقيقتان' },
              { value: 180, label: '3 دقائق' },
              { value: 300, label: '5 دقائق' },
              { value: 420, label: '7 دقائق' },
            ]}
          />
        </SettingRow>

        <SettingRow icon={Vote} title="مدة التصويت" desc="وقت اختيار المشتبه به">
          <Segmented
            value={settings.voteDuration}
            onChange={(v) => updateSettings({ voteDuration: v })}
            options={[
              { value: 30, label: '30 ث' },
              { value: 45, label: '45 ث' },
              { value: 60, label: '60 ث' },
              { value: 90, label: '90 ث' },
              { value: 120, label: '120 ث' },
            ]}
          />
        </SettingRow>

        <SettingRow icon={Volume2} title="الأصوات" desc="مؤثرات الأزرار والتنبيهات">
          <Toggle checked={settings.sound} onChange={(v) => updateSettings({ sound: v })} />
        </SettingRow>

        <SettingRow icon={BellRing} title="الاهتزاز" desc="نبضات لميس على الهاتف">
          <Toggle checked={settings.vibration} onChange={(v) => updateSettings({ vibration: v })} />
        </SettingRow>

        <SettingRow icon={Moon} title="الوضع الداكن" desc="مظهر الليل العميق">
          <Toggle checked={settings.darkMode} onChange={(v) => updateSettings({ darkMode: v })} />
        </SettingRow>
      </GlassCard>

      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
          <Save className="w-3.5 h-3.5" />
          تُحفظ الإعدادات تلقائيًا على جهازك
        </p>
        <Button variant="outline" size="sm" icon={RotateCcw} onClick={resetSettings}>
          إعادة الافتراضي
        </Button>
      </div>
    </div>
  );
}
