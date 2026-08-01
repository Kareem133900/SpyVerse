/**
 * أدوات العشوائية — خلط اللاعبين واختيار الجواسيس والكلمات
 */

/** خلط مصفوفة عشوائيًا (Fisher–Yates) دون تعديل الأصل */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** اختيار عنصر عشوائي واحد */
export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** اختيار عدد من العناصر الفريدة عشوائيًا */
export function pickUnique<T>(arr: readonly T[], count: number): T[] {
  return shuffle(arr).slice(0, Math.max(0, Math.min(count, arr.length)));
}
