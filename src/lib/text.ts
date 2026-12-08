/**
 * نرمال‌سازی متن فارسی برای جست‌وجو.
 * «ي» و «ك» عربی، اعراب، نیم‌فاصله و شکل‌های مختلف الف را یکسان می‌کند
 * تا جست‌وجوی «آب» و «اب» هر دو نتیجه بدهند.
 */
export function normalizePersian(value: string) {
  return value
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ی")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[\u200c\u200d\u200e\u200f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
