/**
 * محرك الأصوات — مؤثرات صوتية مولّدة بالكامل عبر Web Audio API
 * لا يحتاج أي ملفات صوتية، لذلك يعمل بدون إنترنت 100%
 */

/** أسماء المؤثرات المتاحة */
export type SoundName =
  | 'click'
  | 'flip'
  | 'hide'
  | 'tick'
  | 'alarm'
  | 'vote'
  | 'win'
  | 'lose';

class SoundEngine {
  private ctx: AudioContext | null = null;

  /** إنشاء أو استئناف سياق الصوت عند الحاجة (يتطلب تفاعل المستخدم أولاً) */
  private ensure(): AudioContext | null {
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  /** نغمة أساسية مع مظروف صوتي ناعم لتجنب الطقطقة */
  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.16,
    slideTo?: number,
    delay = 0,
  ) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(slideTo, 1), t0 + duration);
    }

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.03);
  }

  /** نقرة زر خفيفة */
  click() {
    this.tone(520, 0.07, 'triangle', 0.15, 780);
  }

  /** كشف البطاقة — صعود ناعم */
  flip() {
    this.tone(220, 0.3, 'sine', 0.18, 740);
    this.tone(440, 0.22, 'triangle', 0.1, 900, 0.06);
  }

  /** إخفاء البطاقة — نزول ناعم */
  hide() {
    this.tone(680, 0.22, 'sine', 0.13, 240);
  }

  /** نبضة العد التنازلي */
  tick() {
    this.tone(980, 0.07, 'square', 0.09);
  }

  /** تنبيه نهاية الوقت — نبضتان متتاليتان */
  alarm() {
    this.tone(1240, 0.16, 'square', 0.13);
    this.tone(1240, 0.26, 'square', 0.13, undefined, 0.22);
  }

  /** صوت إضافة تصويت */
  vote() {
    this.tone(660, 0.06, 'triangle', 0.12, 880);
  }

  /** لحن الفوز — أربيجيو صاعد مبهج */
  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this.tone(f, 0.24, 'triangle', 0.17, undefined, i * 0.13));
    this.tone(1318.5, 0.45, 'sine', 0.13, undefined, 0.56);
  }

  /** لحن الخسارة — تدرج هابط حزين */
  lose() {
    const notes = [392, 329.63, 261.63, 196];
    notes.forEach((f, i) => this.tone(f, 0.28, 'sawtooth', 0.07, undefined, i * 0.15));
  }
}

/** نسخة واحدة مشتركة في كل التطبيق */
export const sounds = new SoundEngine();

/** تشغيل اهتزاز الجهاز إن كان مدعومًا ومفعّلًا */
export function vibrate(enabled: boolean, pattern: number | number[]) {
  if (!enabled) return;
  try {
    if ('vibrate' in navigator) navigator.vibrate(pattern);
  } catch {
    /* بعض الأجهزة لا تدعم الاهتزاز — تجاهل */
  }
}
