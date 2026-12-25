/*
  نرمال‌سازی و جست‌وجوی متن فارسی.
  تفاوت‌های رایج عربی/فارسی (ي/ی، ك/ک)، همزه‌ها، نیم‌فاصله و
  فاصله‌های اضافی یکسان می‌شوند تا جست‌وجو با تایپ ساده هم نتیجه بدهد.
*/

export type SearchEntry = {
  title: string;
  description: string;
  href: string;
  keywords?: string;
  group: string;
};

export function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/ة/g, "ه")
    .replace(/[أإآ]/g, "ا")
    .replace(/[ؤئ]/g, "ی")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200c\u200f\u200e\s]+/g, " ")
    .trim();
}

/** همه‌ی کلمه‌های جست‌وجو باید در عنوان، توضیح، کلیدواژه یا دسته باشند. */
export function searchEntries<T extends SearchEntry>(
  items: readonly T[],
  query: string,
  limit: number,
): T[] {
  const normalizedQuery = normalizeSearch(query);

  if (normalizedQuery.length < 2) return [];

  const tokens = normalizedQuery.split(" ").filter(Boolean);

  return items
    .map((item, index) => {
      const title = normalizeSearch(item.title);
      const text = normalizeSearch(
        `${item.title} ${item.description} ${item.keywords ?? ""} ${item.group}`,
      );

      if (!tokens.every((token) => text.includes(token))) return null;

      // عنوانی که با عبارت شروع شود، بالاتر می‌آید.
      const score = title.startsWith(normalizedQuery) ? 0 : title.includes(normalizedQuery) ? 1 : 2;

      return { item, score, index };
    })
    .filter(
      (match): match is { item: T; score: number; index: number } => match !== null,
    )
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, limit)
    .map((match) => match.item);
}
