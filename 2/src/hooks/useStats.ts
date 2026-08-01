/**
 * هوك الإحصائيات — يتتبع الجولات والانتصارات وعدد مرات لعب دور الجاسوس
 * لكل لاعب (حسب الاسم) ويحفظها في التخزين المحلي
 */
import { useCallback, useState } from 'react';
import type { GameStats, Player, Winner } from '../types';
import { STORAGE_KEYS, storage } from '../utils/storage';

const DEFAULT_STATS: GameStats = {
  roundsPlayed: 0,
  citizensWins: 0,
  spyWins: 0,
  players: {},
};

export function useStats() {
  const [stats, setStats] = useState<GameStats>(() =>
    storage.load(STORAGE_KEYS.stats, DEFAULT_STATS),
  );

  /** تسجيل توزيع أدوار جديد — يزيد عدّاد التجسس لمن حصل على الدور */
  const recordDeal = useCallback((players: Player[]) => {
    setStats((prev) => {
      const map = { ...prev.players };
      for (const p of players) {
        const entry = { ...(map[p.name] ?? { wins: 0, spyTimes: 0 }) };
        if (p.isSpy) entry.spyTimes += 1;
        map[p.name] = entry;
      }
      const next: GameStats = { ...prev, players: map };
      storage.save(STORAGE_KEYS.stats, next);
      return next;
    });
  }, []);

  /** تسجيل نتيجة جولة مكتملة وتوزيع نقاط الفوز على الفريق الرابح */
  const recordResult = useCallback((winner: Winner, players: Player[]) => {
    setStats((prev) => {
      const map = { ...prev.players };
      for (const p of players) {
        const entry = { ...(map[p.name] ?? { wins: 0, spyTimes: 0 }) };
        const won =
          (winner === 'citizens' && !p.isSpy) || (winner === 'spies' && p.isSpy);
        if (won) entry.wins += 1;
        map[p.name] = entry;
      }
      const next: GameStats = {
        roundsPlayed: prev.roundsPlayed + 1,
        citizensWins: prev.citizensWins + (winner === 'citizens' ? 1 : 0),
        spyWins: prev.spyWins + (winner === 'spies' ? 1 : 0),
        players: map,
      };
      storage.save(STORAGE_KEYS.stats, next);
      return next;
    });
  }, []);

  return { stats, recordDeal, recordResult };
}
