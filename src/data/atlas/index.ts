import { ANCIENT_SYMBOLS } from "./ancient-symbols";
import { DREAM_SYMBOLS } from "./dream-symbols";
import { TAROT_SYMBOLS } from "./tarot-symbols";
import type {
  AtlasCategoryMeta,
  AtlasCategorySlug,
  AtlasSymbol,
} from "./types";

export type {
  AtlasCategoryMeta,
  AtlasCategorySlug,
  AtlasFallbackIcon,
  AtlasSymbol,
} from "./types";

export const ATLAS_PAGE_TITLE =
  "اطلس نمادها؛ معنای نشانه‌ها در خواب، تاروت و فرهنگ‌های کهن";

export const ATLAS_PAGE_DESCRIPTION =
  "بعضی تصویرها فقط یک شکل ساده نیستند؛ پشت آن‌ها روایت‌ها، تجربه‌ها و برداشت‌های گوناگونی قرار دارد. در اطلس نمادهای نیلوا‌مون با نشانه‌هایی از دنیای خواب، کارت‌های تاروت و فرهنگ‌های کهن آشنا می‌شوی.";

export const ATLAS_EYEBROW = "اطلس نمادها";

export const ATLAS_INTRO =
  "بعضی تصویرها فقط یک شکل ساده نیستند؛ پشت آن‌ها روایت‌ها، تجربه‌ها و برداشت‌های گوناگونی قرار دارد. در اطلس نمادهای نیلوا‌مون با نشانه‌هایی از دنیای خواب، کارت‌های تاروت و فرهنگ‌های کهن آشنا می‌شوی. اینجا قرار نیست برای هر نماد یک معنی قطعی پیدا کنیم؛ هدف این است که با زمینه و لایه‌های مختلف معنای آن آشناتر شویم.";

export const ATLAS_GUIDE =
  "هر نماد را می‌شود از چند زاویه بررسی کرد: معنای فرهنگی و تاریخی، جایگاه آن در یک سنت نمادین و احساسی که در خودت ایجاد می‌کند. هر نماد، داستانی در دل خود دارد؛ با شناخت ریشه‌ها و معناهای آن، می‌توانی دریچه‌های تازه‌ای به جهان درون و پیرامونت باز کنی.";

export const ATLAS_DREAM_LIBRARY_TITLE = "کتابخانه‌ی کامل تعبیر خواب";

export const ATLAS_DREAM_LIBRARY_TEXT =
  "اگر می‌خواهی معنی یک خواب یا نماد مشخص را دقیق‌تر بررسی کنی، در کتابخانه‌ی تعبیر خواب نیلوا‌مون می‌توانی نمادها را بر اساس حروف الفبا یا موضوع پیدا کنی. برای هر نماد، توضیح جداگانه‌ای آماده شده تا راحت‌تر به سراغ موضوع موردنظرت بروی.";

export const ATLAS_DREAM_LIBRARY_CTA = "رفتن به کتابخانه‌ی تعبیر خواب";

export const ATLAS_CATEGORIES: readonly AtlasCategoryMeta[] = [
  {
    slug: "dream",
    title: "نمادهای خواب",
    heading: "نمادهای خواب و معنای تصویرهای ناخودآگاه",
    shortDescription:
      "تصویرهایی که در رؤیا ظاهر می‌شوند و می‌توان آن‌ها را در پیوند با هیجان‌ها، تجربه‌های روزمره و تداعی‌های شخصی بررسی کرد.",
    intro:
      "خواب‌ها گاهی با تصویرهایی ساده اما ماندگار به یادمان می‌مانند؛ مثل آب، مار، خانه، کودک یا سایه. در روان‌شناسی تحلیلی، این تصویرها می‌توانند راهی برای فکرکردن به احساسات، خاطره‌ها و تجربه‌های درونی باشند. بااین‌حال، هیچ نمادی برای همه‌ی افراد یک معنی ثابت ندارد. چیزی که در خواب تو ظاهر شده، باید در کنار اتفاق‌های این روزها و احساسی که هنگام خواب داشته‌ای بررسی شود.",
    heroImage: "/images/atlas/atlas-dream-hero.webp",
    heroImageAlt:
      "چشم‌انداز رؤیایی دریاچه‌ای آرام در شب پرستاره با هلال ماه و آسمان بنفش",
    interpretationLabel: "نگاه یونگی",
    disclaimerTitle: "یادداشتی درباره‌ی تعبیر خواب",
    disclaimer:
      "هر خواب، روایتی شخصی است؛ نمادها می‌توانند دریچه‌ای برای شناخت احساسات، تجربه‌ها و لایه‌های پنهان ذهن باشند.",
  },
  {
    slug: "tarot",
    title: "نمادهای تاروت",
    heading: "نمادهای تاروت و مفهوم کارت‌های آرکانای کبیر",
    shortDescription:
      "نشانه‌ها و تصویرهای پنج کارت شناخته‌شده از آرکانای کبیر و شیوه‌های رایج خواندن آن‌ها.",
    intro:
      "کارت‌های تاروت فقط تصویرهایی تزئینی نیستند؛ هر کارت از مجموعه‌ای از نشانه‌ها، رنگ‌ها و روایت‌های تصویری ساخته شده است. در این بخش با چند کارت شناخته‌شده‌ی آرکانای کبیر و برداشت‌های نمادین رایج از آن‌ها آشنا می‌شوی. معنی یک کارت می‌تواند با توجه به تصویر، جایگاه آن در چیدمان و شیوه‌ی خواندن تغییر کند.",
    heroImage: "/images/atlas/atlas-tarot-hero.webp",
    heroImageAlt:
      "کارت‌های تاروت با پشت‌های نقش‌دار روی پارچه‌ی مخملی بنفش در نور شمع",
    interpretationLabel: "خوانش نمادین کارت",
    disclaimerTitle: "یادداشتی درباره‌ی تفسیر تاروت",
    disclaimer:
      "هر کارت تاروت، روایتی از یکی از چهره‌های تجربه‌ی انسانی است؛ از امید و دگرگونی تا انتخاب و شناخت خویشتن. معنای هر کارت در کنار پرسش و مسیر شخصی تو، لایه‌های تازه‌ای پیدا می‌کند.",
  },
  {
    slug: "ancient",
    title: "نمادهای کهن",
    heading: "نمادهای کهن و ریشه‌های فرهنگی نشانه‌ها",
    shortDescription:
      "نقش‌مایه‌هایی که در دوره‌ها و فرهنگ‌های مختلف به شکل‌های گوناگون ظاهر شده‌اند؛ هرکدام با پیشینه‌ای مستقل و چندلایه.",
    intro:
      "بعضی نقش‌ها قرن‌ها و حتی هزاران سال در آثار هنری، آیین‌ها و روایت‌های مردمان مختلف تکرار شده‌اند. اما یک شکل مشابه همیشه به معنی یکسان یا خاستگاه مشترک نیست. در این بخش، نمادهایی مانند چشم‌زخم، دست همسا، خورشید و ماه را با توجه به پیشینه و زمینه‌ی فرهنگی‌شان معرفی می‌کنیم؛ تا میان تاریخ، باورهای مردمی و برداشت‌های امروزی تفاوت بگذاریم.",
    heroImage: "/images/atlas/atlas-ancient-hero.webp",
    heroImageAlt:
      "نقش‌برجسته‌های زرین خورشید، دست همسا، هلال ماه و مارپیچ بر سنگ سرمه‌ای",
    interpretationLabel: "پیشینه و زمینه‌ی فرهنگی",
    disclaimerTitle: "یادداشتی درباره‌ی نمادهای کهن",
    disclaimer:
      "در نقش‌ها و نشانه‌های تمدن‌های کهن، ردّی از نگاه انسان به جهان، زندگی و رازهای هستی باقی مانده است؛ هر نماد، دریچه‌ای به سوی داستانی از گذشته است.",
  },
];

const SYMBOLS_BY_CATEGORY: Record<AtlasCategorySlug, readonly AtlasSymbol[]> =
  {
    dream: DREAM_SYMBOLS,
    tarot: TAROT_SYMBOLS,
    ancient: ANCIENT_SYMBOLS,
  };

export const ATLAS_SYMBOLS: readonly AtlasSymbol[] = [
  ...DREAM_SYMBOLS,
  ...TAROT_SYMBOLS,
  ...ANCIENT_SYMBOLS,
];

export function isAtlasCategory(value: string): value is AtlasCategorySlug {
  return (
    value === "dream" || value === "tarot" || value === "ancient"
  );
}

export function getAtlasCategory(
  slug: string
): AtlasCategoryMeta | undefined {
  return ATLAS_CATEGORIES.find((category) => category.slug === slug);
}

export function getAtlasSymbolsByCategory(
  category: AtlasCategorySlug
): readonly AtlasSymbol[] {
  return SYMBOLS_BY_CATEGORY[category];
}

export function getAtlasSymbol(
  category: string,
  slug: string
): { symbol: AtlasSymbol; category: AtlasCategoryMeta } | undefined {
  if (!isAtlasCategory(category)) return undefined;

  const categoryMeta = getAtlasCategory(category);
  const symbol = SYMBOLS_BY_CATEGORY[category].find(
    (item) => item.slug === slug
  );

  if (!categoryMeta || !symbol) return undefined;

  return { symbol, category: categoryMeta };
}

export function getRelatedSymbols(
  category: AtlasCategorySlug,
  slug: string,
  limit = 3
): readonly AtlasSymbol[] {
  const others = SYMBOLS_BY_CATEGORY[category].filter(
    (item) => item.slug !== slug
  );

  if (others.length <= limit) return others;

  const index = SYMBOLS_BY_CATEGORY[category].findIndex(
    (item) => item.slug === slug
  );
  const start = Math.max(0, index);
  const rotated = [...others.slice(start), ...others.slice(0, start)];

  return rotated.slice(0, limit);
}

export function atlasSymbolHref(symbol: AtlasSymbol) {
  return `/atlas/${symbol.category}/${symbol.slug}`;
}

export const ATLAS_STATIC_PARAMS = ATLAS_SYMBOLS.map((symbol) => ({
  category: symbol.category,
  slug: symbol.slug,
}));
