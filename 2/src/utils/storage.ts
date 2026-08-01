/**
 * أدوات التخزين المحلي — كل بيانات اللعبة تبقى داخل جهاز المستخدم
 * بدون أي سيرفر أو حسابات
 */

export const storage = {
  /** تحميل قيمة من التخزين مع دمجها على القيم الافتراضية */
  load<T extends object>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return { ...fallback, ...(parsed as Partial<T>) };
      }
      return fallback;
    } catch {
      return fallback;
    }
  },

  /** تحميل مصفوفة أو أي قيمة خام */
  loadRaw<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  /** حفظ أي قيمة بصيغة JSON */
  save<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* التخزين ممتلئ أو غير متاح — نتجاهل بصمت */
    }
  },
};

/** مفاتيح التخزين المستخدمة في اللعبة */
export const STORAGE_KEYS = {
  settings: 'kashf_settings',
  stats: 'kashf_stats',
  names: 'kashf_names',
} as const;
