import type { MetadataRoute } from "next";

import { ATLAS_SYMBOLS } from "@/data/atlas";
import {
  DREAM_PER_PAGE,
  dreamCategories,
  dreamLetters,
  dreamPageHref,
  dreamSymbols,
  isPublishedDreamSymbol,
  symbolsByCategory,
  symbolsByLetter,
} from "@/data/dream-library";
import {
  publishedPsychologyTests,
  psychologyArticles,
  psychologyCategories,
  psychologyCategoryHref,
} from "@/data/psychology";
import { IS_LIVE, SITE_URL } from "@/lib/site";

const FORTUNE_PATHS = [
  "/fal",
  "/fal/hafez",
  "/fal/tarot",
  "/fal/coffee",
  "/fal/candle",
  "/fal/tea",
  "/fal/daily",
  "/fal/love",
  "/fal/birth-month",
  "/fal/istikhara",
  "/tabir-khab",
  "/tabir-khab/ai",
] as const;

const CONTENT_PATHS = [
  "/atlas",
  "/calendar",
  "/calendar/tabdil-tarikh",
  "/psychology",
  "/psychology/tests",
  "/cooking",
  "/tabir-khab/library",
  "/ai",
  "/magazine",
] as const;

/** همه‌ی صفحه‌های یک آرشیو؛ صفحه‌ی اول همان مسیر پایه است. */
function archivePaths(basePath: string, count: number) {
  const totalPages = Math.max(1, Math.ceil(count / DREAM_PER_PAGE));

  return Array.from({ length: totalPages }, (_, index) =>
    dreamPageHref(basePath, index + 1)
  );
}

/*
  نقشهٔ سایت.
  در حالت تست (IS_LIVE=false) فهرست خالی برمی‌گردد تا با noindex هم‌خوان باشد.
  از کتابخانه فقط مقاله‌های منتشرشده و صفحه‌های آرشیو وارد می‌شوند؛
  صفحه‌های پیش‌نویس نمادها اینجا نیستند.
*/
export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_LIVE) return [];

  const dreamArchivePaths: string[] = [];

  dreamLetters.forEach((letter) => {
    const count = symbolsByLetter(letter.letter).length;
    if (count > 0) {
      dreamArchivePaths.push(
        ...archivePaths(`/tabir-khab/library/letter/${letter.slug}`, count)
      );
    }
  });

  dreamCategories.forEach((category) => {
    const count = symbolsByCategory(category.slug).length;
    if (count > 0) {
      dreamArchivePaths.push(
        ...archivePaths(`/tabir-khab/library/category/${category.slug}`, count)
      );
    }
  });

  /* صفحه‌ی اول کتابخانه در CONTENT_PATHS آمده است. */
  dreamArchivePaths.push(
    ...archivePaths("/tabir-khab/library", dreamSymbols.length).slice(1)
  );

  const publishedSymbols = dreamSymbols.filter(isPublishedDreamSymbol);

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...FORTUNE_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/fal" ? 0.8 : 0.7,
    })),
    ...CONTENT_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...ATLAS_SYMBOLS.map((symbol) => ({
      url: `${SITE_URL}/atlas/${symbol.category}/${symbol.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...psychologyCategories.map((category) => ({
      url: `${SITE_URL}${psychologyCategoryHref(category.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...psychologyArticles.map((article) => ({
      url: `${SITE_URL}/psychology/articles/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(article.publishedAt || article.updatedAt
        ? { lastModified: new Date(article.updatedAt ?? article.publishedAt!) }
        : {}),
    })),
    ...publishedPsychologyTests().map((test) => ({
      url: `${SITE_URL}/psychology/tests/${test.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...dreamArchivePaths.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...publishedSymbols.map((symbol) => ({
      url: `${SITE_URL}/tabir-khab/library/symbol/${symbol.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(symbol.updatedAt || symbol.publishedAt
        ? { lastModified: new Date(symbol.updatedAt ?? symbol.publishedAt!) }
        : {}),
    })),
  ];
}
