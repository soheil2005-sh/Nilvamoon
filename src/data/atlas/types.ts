/*
  انواع داده‌ی اطلس نمادها (نسخه‌ی گسترده‌ی /atlas).
  این ماژول جدا از src/data/symbol-atlas.ts است تا محتوای صفحه‌ی اصلی
  و بخش SymbolsAtlas دست‌نخورده بماند.
*/

export type AtlasCategorySlug = "dream" | "tarot" | "ancient";

export type AtlasFallbackIcon =
  | "forest"
  | "death"
  | "child"
  | "tower"
  | "sun"
  | "moon"
  | "hamsa";

export type AtlasSymbol = {
  slug: string;
  category: AtlasCategorySlug;
  name: string;
  englishName?: string;
  /** متن کارت؛ توضیح کوتاه برای کارت‌های فهرست. */
  shortDescription: string;
  /** شرح کامل نماد؛ پاراگراف‌ها با خط خالی جدا می‌شوند. */
  description: string;
  /** نگاه یونگی / خوانش نمادین کارت / پیشینه و زمینه‌ی فرهنگی. */
  interpretation: string;
  /** جزئیات مهم در خواب (فقط برای نمادهای خواب). */
  details?: readonly string[];
  /** مسیر تصویر اختصاصی؛ اگر نباشد fallbackIcon نمایش داده می‌شود. */
  image?: string;
  imageAlt: string;
  fallbackIcon?: AtlasFallbackIcon;
  metaTitle: string;
  metaDescription: string;
};

export type AtlasCategoryMeta = {
  slug: AtlasCategorySlug;
  /** عنوان کوتاه برای مسیر، برچسب و کارت دسته. */
  title: string;
  /** عنوان کامل بخش در صفحه‌ی اطلس. */
  heading: string;
  shortDescription: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  /** برچسب بخش تفسیر در صفحه‌ی جزئیات. */
  interpretationLabel: string;
  disclaimerTitle: string;
  disclaimer: string;
};
