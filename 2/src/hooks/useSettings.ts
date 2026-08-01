/**
 * هوك الإعدادات — يقرأ الإعدادات من التخزين المحلي ويحفظ أي تعديل فورًا
 */
import { useCallback, useState } from 'react';
import type { Settings } from '../types';
import { STORAGE_KEYS, storage } from '../utils/storage';

/** القيم الافتراضية عند أول تشغيل */
export const DEFAULT_SETTINGS: Settings = {
  playerCount: 6,
  spyCount: 1,
  roundDuration: 180,
  voteDuration: 60,
  sound: true,
  vibration: true,
  darkMode: true,
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() =>
    storage.load(STORAGE_KEYS.settings, DEFAULT_SETTINGS),
  );

  /** تحديث جزئي مع ضمان منطقية عدد الجواسيس مقارنة بعدد اللاعبين */
  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next: Settings = { ...prev, ...patch };
      const maxSpies = Math.max(1, Math.min(3, next.playerCount - 2));
      if (next.spyCount > maxSpies) next.spyCount = maxSpies;
      storage.save(STORAGE_KEYS.settings, next);
      return next;
    });
  }, []);

  /** إعادة كل الإعدادات إلى الوضع الافتراضي */
  const resetSettings = useCallback(() => {
    storage.save(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return { settings, updateSettings, resetSettings };
}
