/**
 * أنواع البيانات الأساسية للعبة "كشف المستور"
 * ملف مركزي يجمع كل الواجهات المستخدمة في المشروع
 */

/** إعدادات اللعبة (تُحفظ في LocalStorage) */
export interface Settings {
  /** عدد اللاعبين: من 3 إلى 20 */
  playerCount: number;
  /** عدد الجواسيس: 1 إلى 3 */
  spyCount: number;
  /** مدة الجولة بالثواني */
  roundDuration: number;
  /** مدة التصويت بالثواني */
  voteDuration: number;
  /** تشغيل الأصوات */
  sound: boolean;
  /** تشغيل الاهتزاز */
  vibration: boolean;
  /** الوضع الداكن */
  darkMode: boolean;
}

/** لاعب واحد داخل الجولة */
export interface Player {
  id: number;
  name: string;
  isSpy: boolean;
}

/** إحصائية لاعب مفرد (مفتاحها الاسم) */
export interface PlayerStat {
  /** عدد مرات الفوز */
  wins: number;
  /** عدد مرات لعب دور الجاسوس */
  spyTimes: number;
}

/** الإحصائيات التراكمية للعبة كلها */
export interface GameStats {
  roundsPlayed: number;
  citizensWins: number;
  spyWins: number;
  players: Record<string, PlayerStat>;
}

/** شاشات اللعبة المختلفة */
export type Phase =
  | 'menu'
  | 'instructions'
  | 'settings'
  | 'categories'
  | 'about'
  | 'setup'
  | 'reveal'
  | 'round'
  | 'voting'
  | 'results'
  | 'exit';

/** الفريق الفائز في الجولة */
export type Winner = 'citizens' | 'spies' | null;
