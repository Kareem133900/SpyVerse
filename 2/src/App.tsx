/**
 * التطبيق الرئيسي — "كشف المستور"
 * يدير التنقل بين الشاشات بحركات انتقالية (Framer Motion)
 * ويوفّر زر كتم الصوت العائم والخلفية المتحركة خلف كل الشاشات
 */
import type { ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { GameProvider, useGame } from './hooks/useGame';
import type { Phase } from './types';
import { AnimatedBackground } from './components/AnimatedBackground';
import { MainMenu } from './screens/MainMenu';
import { SettingsScreen } from './screens/SettingsScreen';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { InstructionsScreen, AboutScreen } from './screens/InfoScreens';
import { SetupScreen } from './screens/SetupScreen';
import { RevealScreen } from './screens/RevealScreen';
import { RoundScreen } from './screens/RoundScreen';
import { VotingScreen } from './screens/VotingScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { ExitScreen } from './screens/ExitScreen';

/** خريطة الشاشات */
const SCREENS: Record<Phase, ComponentType> = {
  menu: MainMenu,
  instructions: InstructionsScreen,
  settings: SettingsScreen,
  categories: CategoriesScreen,
  about: AboutScreen,
  setup: SetupScreen,
  reveal: RevealScreen,
  round: RoundScreen,
  voting: VotingScreen,
  results: ResultsScreen,
  exit: ExitScreen,
};

/** زر كتم/تشغيل الصوت العائم */
function MuteFab() {
  const { settings, updateSettings } = useGame();
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      onClick={() => updateSettings({ sound: !settings.sound })}
      aria-label={settings.sound ? 'كتم الصوت' : 'تشغيل الصوت'}
      className="fixed top-4 left-4 z-50 w-11 h-11 rounded-2xl grid place-items-center border border-white/10 bg-white/[0.06] backdrop-blur-xl text-slate-200 hover:bg-white/[0.12] transition-colors cursor-pointer"
    >
      {settings.sound ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
    </motion.button>
  );
}

/** هيكل التطبيق الداخلي (داخل مزوّد السياق) */
function Shell() {
  const { phase } = useGame();
  const Screen = SCREENS[phase];

  return (
    <div className="relative min-h-dvh text-slate-100 font-tajawal overflow-x-hidden">
      <AnimatedBackground />
      <MuteFab />

      <AnimatePresence mode="wait">
        <motion.main
          key={phase}
          initial={{ opacity: 0, y: 28, scale: 0.985, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -24, scale: 0.99, filter: 'blur(8px)' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Screen />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  );
}
