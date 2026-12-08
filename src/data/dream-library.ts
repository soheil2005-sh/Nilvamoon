/*
  کتابخانه‌ی تعبیر خواب.

  ساختار بر اساس حروف الفبای فارسی و دسته‌بندی موضوعی است. هیچ تعبیری
  در این فایل نوشته نشده و entries عمداً خالی است: تعبیر خواب باید از
  منابع موردنظر صاحب سایت وارد شود، نه ساخته‌ی دستی. برای افزودن یک
  نماد، یک شیء به entries اضافه کنید؛ صفحه‌ی آن نماد، فهرست حرف و
  جست‌وجو به‌صورت خودکار آن را نشان می‌دهند.
*/

export type DreamLetter = {
  /** حرف فارسی */
  letter: string;
  /** نام حرف برای خوانایی و slug انگلیسی برای نشانی پایدار */
  name: string;
  slug: string;
};

export type DreamSymbol = {
  slug: string;
  term: string;
  letter: string;
  category: string;
  summary: string;
  interpretation: string[];
  related?: string[];
  source?: string;
  /** تاریخ اولین انتشار؛ برای ساختار داده‌ای Article لازم است. */
  publishedAt: string;
  updatedAt?: string;
};

export type DreamCategory = {
  slug: string;
  title: string;
};

export const dreamLetters: DreamLetter[] = [
  { letter: "آ", name: "آ", slug: "aa" },
  { letter: "ا", name: "الف", slug: "alef" },
  { letter: "ب", name: "ب", slug: "be" },
  { letter: "پ", name: "پ", slug: "pe" },
  { letter: "ت", name: "ت", slug: "te" },
  { letter: "ث", name: "ث", slug: "se" },
  { letter: "ج", name: "جیم", slug: "jim" },
  { letter: "چ", name: "چ", slug: "che" },
  { letter: "ح", name: "ح", slug: "he" },
  { letter: "خ", name: "خ", slug: "khe" },
  { letter: "د", name: "دال", slug: "dal" },
  { letter: "ذ", name: "ذال", slug: "zal" },
  { letter: "ر", name: "ر", slug: "re" },
  { letter: "ز", name: "ز", slug: "ze" },
  { letter: "ژ", name: "ژ", slug: "zhe" },
  { letter: "س", name: "سین", slug: "sin" },
  { letter: "ش", name: "شین", slug: "shin" },
  { letter: "ص", name: "صاد", slug: "sad" },
  { letter: "ض", name: "ضاد", slug: "zad" },
  { letter: "ط", name: "طا", slug: "ta" },
  { letter: "ظ", name: "ظا", slug: "za" },
  { letter: "ع", name: "عین", slug: "eyn" },
  { letter: "غ", name: "غین", slug: "gheyn" },
  { letter: "ف", name: "ف", slug: "fe" },
  { letter: "ق", name: "قاف", slug: "ghaf" },
  { letter: "ک", name: "کاف", slug: "kaf" },
  { letter: "گ", name: "گاف", slug: "gaf" },
  { letter: "ل", name: "لام", slug: "lam" },
  { letter: "م", name: "میم", slug: "mim" },
  { letter: "ن", name: "نون", slug: "nun" },
  { letter: "و", name: "واو", slug: "vav" },
  { letter: "ه", name: "ه", slug: "heh" },
  { letter: "ی", name: "ی", slug: "ye" },
];

export const dreamCategories: DreamCategory[] = [
  { slug: "tabiat", title: "طبیعت و عناصر" },
  { slug: "janvaran", title: "حیوانات" },
  { slug: "ashkhas", title: "آدم‌ها و چهره‌ها" },
  { slug: "makan", title: "مکان‌ها" },
  { slug: "ashya", title: "اشیا و وسایل" },
  { slug: "ehsasat", title: "احساسات و موقعیت‌ها" },
  { slug: "roydadha", title: "رویدادها و نمادهای دینی" },
];

/** نمادهای منتشرشده. تا ورود محتوای واقعی خالی می‌ماند. */
export const dreamSymbols: DreamSymbol[] = [];

export function getDreamLetter(slug: string) {
  return dreamLetters.find((item) => item.slug === slug);
}

export function getDreamSymbol(slug: string) {
  return dreamSymbols.find((item) => item.slug === slug);
}

export function symbolsByLetter(letter: string) {
  return dreamSymbols.filter((item) => item.letter === letter);
}

export function symbolsByCategory(slug: string) {
  return dreamSymbols.filter((item) => item.category === slug);
}

export function relatedDreamSymbols(symbol: DreamSymbol, limit = 4) {
  const related = (symbol.related ?? [])
    .map((slug) => dreamSymbols.find((item) => item.slug === slug))
    .filter((item): item is DreamSymbol => Boolean(item));

  if (related.length >= limit) return related.slice(0, limit);

  const sameCategory = dreamSymbols.filter(
    (item) =>
      item.slug !== symbol.slug &&
      item.category === symbol.category &&
      !related.some((picked) => picked.slug === item.slug)
  );

  return [...related, ...sameCategory].slice(0, limit);
}

export function letterForTerm(term: string): string {
  const first = term.trim().charAt(0);
  if (first === "آ") return "آ";
  if (first === "ا") return "ا";
  return first;
}
