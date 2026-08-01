/**
 * أدوات التنسيق العامة
 */

/** تحويل الثواني إلى صيغة "دقيقتين:ثانية" مثل 03:45 */
export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

/** اسم اللاعب الافتراضي عندما لا يتم إدخال اسم */
export function defaultPlayerName(index: number): string {
  return `لاعب ${index + 1}`;
}
