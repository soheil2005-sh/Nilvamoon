/*
  موتور تقویم نیلوا‌مون.

  سه گاه‌شماری:
  ۱. هجری شمسی (جلالی) — با الگوریتم استاندارد بورکوفسکی (همان الگوریتم
     jalaali-js) که مبنای تقویم رسمی ایران است.
  ۲. میلادی (گرگوری) — تاریخ‌های UTC.
  ۳. هجری قمری — از داده‌های تقویم «ام‌القری» که در ICU/مرورگرها و Node
     موجود است. این انتخاب عمدی است: تقویم قمری به رویت هلال و قرارداد
     منطقه‌ای وابسته است و ما یک قرارداد مشخص و تکرارپذیر را مبنا می‌گیریم.

  هیچ تاریخ‌گذاری دستی یا بازه‌ی هاردکدشده در این فایل نیست؛ تبدیل‌ها
  محاسبه می‌شوند و خروجی برای بازه‌های خارج از پشتیبانی ICU به‌صورت
  null برگردانده می‌شود تا فراخوان بتواند خطا را مدیریت کند.
*/

export type CalendarSystem = "jalali" | "gregorian" | "hijri";

export type DateParts = {
  year: number;
  month: number;
  day: number;
};

export type GregorianDate = DateParts;

export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

export const HIJRI_MONTHS = [
  "محرم",
  "صفر",
  "ربیع‌الاول",
  "ربیع‌الثانی",
  "جمادی‌الاول",
  "جمادی‌الثانی",
  "رجب",
  "شعبان",
  "رمضان",
  "شوال",
  "ذی‌القعده",
  "ذی‌الحجه",
] as const;

export const GREGORIAN_MONTHS = [
  "ژانویه",
  "فوریه",
  "مارس",
  "آوریل",
  "مه",
  "ژوئن",
  "ژوئیه",
  "اوت",
  "سپتامبر",
  "اکتبر",
  "نوامبر",
  "دسامبر",
] as const;

export const SYSTEM_MONTHS: Record<CalendarSystem, readonly string[]> = {
  jalali: JALALI_MONTHS,
  gregorian: GREGORIAN_MONTHS,
  hijri: HIJRI_MONTHS,
};

export const SYSTEM_LABELS: Record<CalendarSystem, string> = {
  jalali: "شمسی",
  gregorian: "میلادی",
  hijri: "قمری",
};

/** شنبه تا جمعه؛ ایندکس صفر یعنی شنبه. */
export const WEEKDAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
] as const;

export const WEEKDAYS_SHORT = ["ش", "ی", "د", "س", "چ", "پ", "ج"] as const;

/* ---------------------------------------------------------------- */
/* ابزارهای عمومی                                                    */
/* ---------------------------------------------------------------- */

function div(a: number, b: number) {
  return Math.trunc(a / b);
}

function mod(a: number, b: number) {
  return a - Math.trunc(a / b) * b;
}

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** عدد را با ارقام فارسی و بدون وابستگی به locale مرورگر برمی‌گرداند. */
export function faNumber(value: number | string) {
  return String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

export function faNumberPadded(value: number, length = 2) {
  return faNumber(String(value).padStart(length, "0"));
}

/** «۱۴۰۵» ← `1405` برای ورودی‌های عددی. */
export function toEnglishDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function isValidDateParts({ year, month, day }: DateParts) {
  return (
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= 31
  );
}

function dayNumber(gy: number, gm: number, gd: number) {
  return Math.floor(Date.UTC(gy, gm - 1, gd) / 86_400_000);
}

function fromDayNumber(value: number): GregorianDate {
  const date = new Date(value * 86_400_000);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

/** ایندکس روز هفته با شنبه = ۰ */
export function weekdayIndex(gy: number, gm: number, gd: number) {
  const date = new Date(Date.UTC(gy, gm - 1, gd));
  return (date.getUTCDay() + 1) % 7;
}

/* ---------------------------------------------------------------- */
/* هجری شمسی (جلالی)                                                 */
/* ---------------------------------------------------------------- */

const BREAKS = [
  -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097,
  2192, 2262, 2324, 2394, 2456, 3178,
];

type JalCal = { leap: number; gy: number; march: number };

function jalCal(jy: number): JalCal {
  const bl = BREAKS.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = BREAKS[0];
  let jump = 0;

  if (jy < jp || jy >= BREAKS[bl - 1]) {
    throw new RangeError(`سال جلالی خارج از بازه است: ${jy}`);
  }

  for (let i = 1; i < bl; i += 1) {
    const jm = BREAKS[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ += div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }

  let n = jy - jp;
  leapJ += div(n, 33) * 8 + div(mod(n, 33) + 3, 4);

  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;

  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;

  if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;

  let leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;

  return { leap, gy, march };
}

function g2d(gy: number, gm: number, gd: number) {
  let d =
    div((gy + div(gm - 8, 6) + 100100) * 1461, 4) +
    div(153 * mod(gm + 9, 12) + 2, 5) +
    gd -
    34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}

function d2g(jdn: number): GregorianDate {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { year: gy, month: gm, day: gd };
}

function j2d(jy: number, jm: number, jd: number) {
  const r = jalCal(jy);
  return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}

function d2j(jdn: number): DateParts {
  const gy = d2g(jdn).year;
  let jy = gy - 621;
  const r = jalCal(jy);
  const jdn1f = g2d(gy, 3, r.march);

  let k = jdn - jdn1f;

  if (k >= 0) {
    if (k <= 185) {
      return { year: jy, month: 1 + div(k, 31), day: mod(k, 31) + 1 };
    }
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }

  return { year: jy, month: 7 + div(k, 30), day: mod(k, 30) + 1 };
}

export function jalaliToGregorian(
  jy: number,
  jm: number,
  jd: number
): GregorianDate {
  if (!isValidDateParts({ year: jy, month: jm, day: jd })) {
    throw new RangeError("تاریخ شمسی نامعتبر است.");
  }

  if (jd > jalaaliMonthLength(jy, jm)) {
    throw new RangeError("روز انتخاب‌شده در این ماه شمسی وجود ندارد.");
  }

  return d2g(j2d(jy, jm, jd));
}

export function gregorianToJalali(
  gy: number,
  gm: number,
  gd: number
): DateParts {
  if (!isValidDateParts({ year: gy, month: gm, day: gd })) {
    throw new RangeError("تاریخ میلادی نامعتبر است.");
  }

  return d2j(g2d(gy, gm, gd));
}

export function isLeapJalaliYear(jy: number) {
  return jalCal(jy).leap === 0;
}

export function jalaaliMonthLength(jy: number, jm: number) {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return isLeapJalaliYear(jy) ? 30 : 29;
}

export function gregorianMonthLength(gy: number, gm: number) {
  return new Date(Date.UTC(gy, gm, 0)).getUTCDate();
}

/* ---------------------------------------------------------------- */
/* هجری قمری — ام‌القری (ICU)                                        */
/* ---------------------------------------------------------------- */

const HIJRI_MIN_YEAR = 1356;
const HIJRI_MAX_YEAR = 1500;

const hijriFormatter = new Intl.DateTimeFormat(
  "en-u-ca-islamic-umalqura-nu-latn",
  {
    timeZone: "UTC",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }
);

function readHijriParts(gy: number, gm: number, gd: number): DateParts | null {
  try {
    const parts = hijriFormatter.formatToParts(
      new Date(Date.UTC(gy, gm - 1, gd))
    );

    const pick = (type: string) => {
      const value = parts.find((part) => part.type === type)?.value;
      return value ? Number(value.replace(/[^\d]/g, "")) : NaN;
    };

    const year = pick("year");
    const month = pick("month");
    const day = pick("day");

    if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) {
      return null;
    }

    return { year, month, day };
  } catch {
    return null;
  }
}

export function gregorianToHijri(
  gy: number,
  gm: number,
  gd: number
): DateParts | null {
  if (!isValidDateParts({ year: gy, month: gm, day: gd })) return null;

  const parts = readHijriParts(gy, gm, gd);
  if (!parts || parts.year < HIJRI_MIN_YEAR || parts.year > HIJRI_MAX_YEAR) {
    return null;
  }

  return parts;
}

function compareParts(a: DateParts, b: DateParts) {
  return a.year - b.year || a.month - b.month || a.day - b.day;
}

/**
 * تبدیل قمری به میلادی.
 * چون ICU جدول ام‌القری را دارد، به‌جای فرمول تقریبی، روزِ منطبق را
 * با جست‌وجوی دودویی روی شماره‌ی روز پیدا می‌کنیم. نتیجه دقیقاً همان
 * تاریخی است که همین محیط برای آن روز قمری گزارش می‌کند.
 */
export function hijriToGregorian(
  hy: number,
  hm: number,
  hd: number
): GregorianDate | null {
  if (!isValidDateParts({ year: hy, month: hm, day: hd })) return null;
  if (hy < HIJRI_MIN_YEAR || hy > HIJRI_MAX_YEAR) return null;

  const target: DateParts = { year: hy, month: hm, day: hd };

  // تخمین اولیه: میانگین طول سال و ماه قمری از مبدأ تقریبی هجرت.
  const estimate =
    dayNumber(622, 7, 19) +
    Math.round((hy - 1) * 354.367) +
    Math.round((hm - 1) * 29.5306) +
    (hd - 1);

  let low = estimate - 70;
  let high = estimate + 70;
  let found: GregorianDate | null = null;

  for (let step = 0; step < 12; step += 1) {
    const middle = Math.floor((low + high) / 2);
    const mid = fromDayNumber(middle);
    const parts = readHijriParts(mid.year, mid.month, mid.day);

    if (!parts) return null;

    const order = compareParts(parts, target);

    if (order === 0) {
      found = mid;
      break;
    }

    if (order < 0) low = middle + 1;
    else high = middle - 1;
  }

  if (!found) return null;

  const check = readHijriParts(found.year, found.month, found.day);
  if (!check || compareParts(check, target) !== 0) return null;

  return found;
}

export function hijriMonthLength(hy: number, hm: number): number | null {
  const start = hijriToGregorian(hy, hm, 1);
  if (!start) return null;

  const next =
    hm === 12
      ? hijriToGregorian(hy + 1, 1, 1)
      : hijriToGregorian(hy, hm + 1, 1);
  if (!next) return null;

  return (
    dayNumber(next.year, next.month, next.day) -
    dayNumber(start.year, start.month, start.day)
  );
}

/* ---------------------------------------------------------------- */
/* API یکسان برای سه گاه‌شماری                                        */
/* ---------------------------------------------------------------- */

/** تاریخ امروز بر اساس ساعت محلی دستگاه. */
export function todayGregorian(now = new Date()): GregorianDate {
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function toSystem(
  system: CalendarSystem,
  gy: number,
  gm: number,
  gd: number
): DateParts | null {
  if (system === "gregorian") {
    return { year: gy, month: gm, day: gd };
  }

  if (system === "jalali") {
    try {
      return gregorianToJalali(gy, gm, gd);
    } catch {
      return null;
    }
  }

  return gregorianToHijri(gy, gm, gd);
}

export function fromSystem(
  system: CalendarSystem,
  parts: DateParts
): GregorianDate | null {
  if (system === "gregorian") {
    if (!isValidDateParts(parts)) return null;
    if (parts.day > gregorianMonthLength(parts.year, parts.month)) return null;
    return parts;
  }

  if (system === "jalali") {
    try {
      return jalaliToGregorian(parts.year, parts.month, parts.day);
    } catch {
      return null;
    }
  }

  return hijriToGregorian(parts.year, parts.month, parts.day);
}

/** تاریخ اولین روز ماه در گاه‌شماری انتخاب‌شده (به میلادی). */
export function monthStart(
  system: CalendarSystem,
  year: number,
  month: number
): GregorianDate | null {
  return fromSystem(system, { year, month, day: 1 });
}

/** تعداد روزهای ماه در گاه‌شماری انتخاب‌شده. */
export function monthLength(
  system: CalendarSystem,
  year: number,
  month: number
): number {
  if (system === "gregorian") return gregorianMonthLength(year, month);
  if (system === "jalali") {
    try {
      return jalaaliMonthLength(year, month);
    } catch {
      return 0;
    }
  }

  return hijriMonthLength(year, month) ?? 0;
}

/** یک ماه جلو/عقب در همان گاه‌شماری. */
export function shiftMonth(
  system: CalendarSystem,
  year: number,
  month: number,
  delta: number
) {
  const index = year * 12 + (month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
}

export type CellDate = {
  gregorian: GregorianDate;
  jalali: DateParts | null;
  hijri: DateParts | null;
};

/** همه‌ی تاریخ‌های یک روز، برای خانه‌های تقویم. */
export function allSystems(gy: number, gm: number, gd: number): CellDate {
  return {
    gregorian: { year: gy, month: gm, day: gd },
    jalali: toSystem("jalali", gy, gm, gd),
    hijri: toSystem("hijri", gy, gm, gd),
  };
}

export function cellKey(date: GregorianDate) {
  return `${date.year}-${date.month}-${date.day}`;
}

/** برچسب کامل فارسی یک تاریخ در سه گاه‌شماری. */
export function describeDate(gy: number, gm: number, gd: number) {
  const jalali = toSystem("jalali", gy, gm, gd);
  const hijri = toSystem("hijri", gy, gm, gd);

  return {
    jalali: jalali
      ? `${faNumber(jalali.day)} ${JALALI_MONTHS[jalali.month - 1]} ${faNumber(jalali.year)}`
      : null,
    hijri: hijri
      ? `${faNumber(hijri.day)} ${HIJRI_MONTHS[hijri.month - 1]} ${faNumber(hijri.year)}`
      : null,
    gregorian: `${faNumber(gd)} ${GREGORIAN_MONTHS[gm - 1]} ${faNumber(gy)}`,
    weekday: WEEKDAYS[weekdayIndex(gy, gm, gd)],
  };
}

export function formatSystemDate(
  system: CalendarSystem,
  parts: DateParts
): string {
  return `${faNumber(parts.day)} ${SYSTEM_MONTHS[system][parts.month - 1]} ${faNumber(parts.year)}`;
}
