/**
 * سياق اللعبة المركزي — "كشف المستور"
 * يجمع الإعدادات والإحصائيات وأسماء اللاعبين وحالة الجولة الحالية
 * ويعرّف كل أحداث اللعبة: التوزيع، الكشف، الجولة، التصويت، النتائج
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { GameStats, Phase, Player, Settings, Winner } from '../types';
import { STORAGE_KEYS, storage } from '../utils/storage';
import { defaultPlayerName } from '../utils/format';
import { pick, pickUnique, shuffle } from '../utils/random';
import { getCategory, getWordPool, pickWord } from '../data/categories';
import { sounds, vibrate, type SoundName } from '../utils/audio';
import { useSettings } from './useSettings';
import { useStats } from './useStats';

/** الحد الأقصى للاعبين (تُخزن أسماؤهم مسبقًا لتسهيل الإدخال) */
const MAX_PLAYERS = 20;

/** تحميل الأسماء المحفوظة أو توليد أسماء افتراضية */
function loadNames(): string[] {
  const saved = storage.loadRaw<string[] | null>(STORAGE_KEYS.names, null);
  if (Array.isArray(saved) && saved.length >= MAX_PLAYERS) return saved.slice(0, MAX_PLAYERS);
  return Array.from({ length: MAX_PLAYERS }, (_, i) => defaultPlayerName(i));
}

/** كل ما يوفّره السياق للشاشات */
export interface GameContextValue {
  // الإعدادات
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  resetSettings: () => void;
  // الإحصائيات
  stats: GameStats;
  // التنقل
  phase: Phase;
  setPhase: (p: Phase) => void;
  // الأسماء
  names: string[];
  setNameAt: (index: number, value: string) => void;
  // حالة الجولة
  categoryId: string;
  category: ReturnType<typeof getCategory>;
  players: Player[];
  word: string;
  revealIndex: number;
  startingId: number | null;
  votes: Record<number, number>;
  winner: Winner;
  votedOutId: number | null;
  pendingSpyGuess: boolean;
  // أحداث اللعبة
  selectCategory: (id: string) => void;
  startGame: () => void;
  nextReveal: () => void;
  startVoting: () => void;
  castVote: (id: number) => void;
  submitSpyGuess: (guess: string) => void;
  finishVoting: (skip?: boolean) => void;
  newRound: () => void;
  changeWord: () => void;
  pickStarter: () => void;
  // مؤثرات
  play: (name: SoundName) => void;
  buzz: (pattern: number | number[]) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const { settings, updateSettings, resetSettings } = useSettings();
  const { stats, recordDeal, recordResult } = useStats();

  const [phase, setPhase] = useState<Phase>('menu');
  const [names, setNames] = useState<string[]>(loadNames);
  const [categoryId, setCategoryId] = useState('random');

  // حالة الجولة
  const [players, setPlayers] = useState<Player[]>([]);
  const [word, setWord] = useState('');
  const [revealIndex, setRevealIndex] = useState(0);
  const [startingId, setStartingId] = useState<number | null>(null);
  const [votes, setVotes] = useState<Record<number, number>>({});
  const [winner, setWinner] = useState<Winner>(null);
  const [votedOutId, setVotedOutId] = useState<number | null>(null);
  const [pendingSpyGuess, setPendingSpyGuess] = useState(false);

  /** تشغيل مؤثر صوتي مع احترام إعداد الكتم */
  const play = useCallback(
    (name: SoundName) => {
      if (settings.sound) sounds[name]();
    },
    [settings.sound],
  );

  /** اهتزاز خفيف مع احترام الإعداد */
  const buzz = useCallback(
    (pattern: number | number[]) => {
      vibrate(settings.vibration, pattern);
    },
    [settings.vibration],
  );

  /** تعديل اسم لاعب وحفظ كل الأسماء */
  const setNameAt = useCallback((index: number, value: string) => {
    setNames((prev) => {
      const next = [...prev];
      next[index] = value;
      storage.save(STORAGE_KEYS.names, next);
      return next;
    });
  }, []);

  /**
   * توزيع جولة جديدة: خلط اللاعبين، اختيار الجواسيس عشوائيًا، وسحب كلمة
   * كل اللاعبين يحصلون على الكلمة نفسها ما عدا الجاسوس
   */
  const deal = useCallback(
    (excludeWord?: string) => {
      const count = settings.playerCount;
      const finalNames = Array.from({ length: count }, (_, i) => {
        const v = (names[i] ?? '').trim();
        return v || defaultPlayerName(i);
      });

      // خلط اللاعبين عشوائيًا
      const shuffled = shuffle(finalNames);
      const dealt: Player[] = shuffled.map((name, id) => ({ id, name, isSpy: false }));

      // اختيار الجاسوس/الجواسيس عشوائيًا
      const spyTotal = Math.min(settings.spyCount, Math.max(1, count - 2));
      const spyIds = pickUnique(dealt.map((p) => p.id), spyTotal);
      dealt.forEach((p) => {
        if (spyIds.includes(p.id)) p.isSpy = true;
      });

      // سحب كلمة من التصنيف المختار
      const pool = getWordPool(categoryId);
      const newWord = pickWord(pool, excludeWord);

      setPlayers(dealt);
      setWord(newWord);
      setRevealIndex(0);
      setVotes({});
      setWinner(null);
      setVotedOutId(null);
      setPendingSpyGuess(false);
      setStartingId(pick(dealt).id);
      recordDeal(dealt);
    },
    [settings.playerCount, settings.spyCount, names, categoryId, recordDeal],
  );

  /** اختيار تصنيف من شاشة التصنيفات والانتقال لإعداد اللاعبين */
  const selectCategory = useCallback((id: string) => {
    setCategoryId(id);
    setPhase('setup');
  }, []);

  /** بدء اللعب: توزيع البطاقات ثم الانتقال لشاشة الكشف */
  const startGame = useCallback(() => {
    deal();
    setPhase('reveal');
  }, [deal]);

  /** الانتقال للاعب التالي في مرحلة كشف البطاقات */
  const nextReveal = useCallback(() => {
    if (revealIndex + 1 >= players.length) {
      setPhase('round');
    } else {
      setRevealIndex(revealIndex + 1);
    }
  }, [revealIndex, players.length]);

  /** بدء مرحلة التصويت وتصفير الأصوات */
  const startVoting = useCallback(() => {
    setVotes({});
    setPhase('voting');
  }, []);

  /** إضافة صوت للاعب معين */
  const castVote = useCallback(
    (id: number) => {
      setVotes((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
      if (settings.sound) sounds.vote();
      vibrate(settings.vibration, 15);
    },
    [settings.sound, settings.vibration],
  );

  /** يسمح للجاسوس الذي يُدان بالتخمين الأخير للكلمة قبل إعلان النتيجة */
  const submitSpyGuess = useCallback(
    (guess: string) => {
      const normalizedGuess = guess.trim().toLowerCase();
      const normalizedWord = word.trim().toLowerCase();
      const result: Winner = normalizedGuess === normalizedWord ? 'spies' : 'citizens';
      setWinner(result);
      setPendingSpyGuess(false);
      recordResult(result, players);
      setPhase('results');
    },
    [players, recordResult, word],
  );

  /** إنهاء التصويت وإعلان الفائز */
  const finishVoting = useCallback(
    (skip = false) => {
      let votedOut: number | null = null;
      if (!skip) {
        let max = 0;
        for (const [id, count] of Object.entries(votes)) {
          if (count > max) {
            max = count;
            votedOut = Number(id);
          }
        }
      }
      const votedPlayer = votedOut !== null ? players.find((p) => p.id === votedOut) : undefined;
      setVotedOutId(votedOut);

      if (votedPlayer?.isSpy) {
        setWinner(null);
        setPendingSpyGuess(true);
        setPhase('results');
        return;
      }

      const result: Winner = votedPlayer?.isSpy ? 'citizens' : 'spies';
      setWinner(result);
      setPendingSpyGuess(false);
      recordResult(result, players);
      setPhase('results');
    },
    [votes, players, recordResult],
  );

  /** إعادة الجولة: توزيع جديد كليًا (كلمات وأدوار جديدة) */
  const newRound = useCallback(() => {
    deal();
    setPhase('reveal');
  }, [deal]);

  /** تغيير الكلمة مع إعادة التوزيع (يستبعد الكلمة الحالية) */
  const changeWord = useCallback(() => {
    deal(word);
    setPhase('reveal');
  }, [deal, word]);

  /** إعادة اختيار اللاعب الذي يبدأ الكلام */
  const pickStarter = useCallback(() => {
    if (players.length > 0) setStartingId(pick(players).id);
  }, [players]);

  const category = getCategory(categoryId);

  const value = useMemo<GameContextValue>(
    () => ({
      settings, updateSettings, resetSettings,
      stats,
      phase, setPhase,
      names, setNameAt,
      categoryId, category, players, word, revealIndex, startingId, votes, winner, votedOutId,
      pendingSpyGuess, selectCategory, startGame, nextReveal, startVoting, castVote,
      submitSpyGuess, finishVoting, newRound, changeWord, pickStarter, play, buzz,
    }),
    [
      settings, updateSettings, resetSettings, stats, phase, names, setNameAt,
      categoryId, category, players, word, revealIndex, startingId, votes, winner, votedOutId,
      pendingSpyGuess, selectCategory, startGame, nextReveal, startVoting, castVote,
      submitSpyGuess, finishVoting, newRound, changeWord, pickStarter, play, buzz,
    ],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

/** الوصول لسياق اللعبة من أي مكوّن */
export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame يجب أن يُستخدم داخل GameProvider');
  return ctx;
}
