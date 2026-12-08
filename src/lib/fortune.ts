/*
  ابزارهای مشترک فال‌ها.
  منطق تولید عدد تصادفیِ ثابت (seeded) دقیقاً از ربات تلگرام نیلوا‌مون
  برداشته شده است تا نتیجه‌ی فال روزانه در طول یک روز ثابت بماند.
*/

export type Rng = () => number;

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

export const toFa = (value: string | number): string =>
  String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);

export function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;

  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }

  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

export function mulberry32(seed: number): Rng {
  let a = seed;

  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const seeded = (key: string): Rng => mulberry32(xmur3(key)());

export const pickOne = <T,>(items: readonly T[], rnd: Rng = Math.random): T =>
  items[Math.floor(rnd() * items.length)];

/** انتخاب چند عضو بدون تکرار (مثل pickMany ربات) */
export function pickMany<T>(
  items: readonly T[],
  count: number,
  rnd: Rng = Math.random
): T[] {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy.slice(0, count);
}

export const todayKey = (): string =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Tehran" });

export function persianDate(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Tehran",
    }).format(date);
  } catch {
    return todayKey();
  }
}

/** نوار درصد به صورت متنی، مطابق خروجی ربات */
export const barOf = (percent: number): string => {
  const filled = Math.max(0, Math.min(10, Math.round(percent / 10)));
  return "▓".repeat(filled) + "░".repeat(10 - filled);
};
