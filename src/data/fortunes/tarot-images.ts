import type { TarotCardData } from "./tarot";

/*
  نگاشت شناسهٔ هر کارت تاروت به تصویر واقعی آن.
  ترتیب فایل‌های منبع با ترتیب کارت‌ها یکی نیست؛ نگاشت بر اساس
  تصویر هر کارت ساخته شده است:
  - ۲۲ آرکانای اصلی به ترتیب (دیوانه تا جهان)
  - عصا، جام، شمشیر و سکه؛ در هر دسته آس تا ده و بعد شاه، ملکه،
    شوالیه و سرباز.
*/

const SUIT_FILES = ["wands", "cups", "swords", "pentacles"] as const;

const RANK_FILES = [
  "ace",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "page",
  "knight",
  "queen",
  "king",
] as const;

export function tarotImageSrc(card: TarotCardData): string {
  const parts = card.id.split("-");

  if (parts[0] === "major") {
    return `/images/tarot/cards/major-${Number(parts[1])}.webp`;
  }

  const suit = SUIT_FILES[Number(parts[1]) - 1] ?? "wands";
  const rank = RANK_FILES[Number(parts[2]) - 1] ?? "ace";

  return `/images/tarot/cards/${suit}-${rank}.webp`;
}

export function tarotImageAlt(card: TarotCardData): string {
  return `تصویر کارت تاروت «${card.name}»`;
}

export const tarotCardImageCount = 78;
