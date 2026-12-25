/*
  فهرست مرکزی جست‌وجوی سایت.

  این فهرست از همان داده‌های منتشرشده‌ای ساخته می‌شود که صفحه‌های سایت
  از آن‌ها استفاده می‌کنند. برای همین با اضافه شدن مقاله، دستور پخت،
  آزمون یا نماد تازه، بدون ویرایش این فایل هم در جست‌وجو پیدا می‌شود.
*/

import { cookingCategories, foodArticles, recipes } from "@/data/cooking";
import {
  dreamCategories,
  dreamLetters,
  dreamSymbolName,
  dreamSymbols,
  isPublishedDreamSymbol,
} from "@/data/dream-library";
import { MAGAZINE_TOPICS } from "@/data/magazine";
import {
  psychologyArticles,
  psychologyCategories,
  psychologyCategoryHref,
  psychologyTests,
} from "@/data/psychology";
import { ATLAS_CATEGORIES } from "@/data/symbol-atlas";
import type { SearchEntry } from "@/lib/search";

export type SearchItem = SearchEntry;

const PAGE_ITEMS: SearchItem[] = [
  // فال‌ها
  {
    group: "فال‌ها",
    title: "همه‌ی فال‌ها",
    description: "فهرست کامل فال‌ها و تجربه‌های نیلوا‌مون",
    href: "/fal",
    keywords: "فال همه فالها تجربه‌ها فهرست پیشگویی",
  },
  {
    group: "فال‌ها",
    title: "فال حافظ",
    description: "فال حافظ همراه شعر، معنی و تفسیر",
    href: "/fal/hafez",
    keywords: "حافظ شعر غزل دیوان نیت لسان الغیب",
  },
  {
    group: "فال‌ها",
    title: "راهنمای فال حافظ",
    description: "شش قدم برای نیت کردن، گرفتن فال و خواندن تعبیر",
    href: "/fal/hafez#hafez-howto-guide",
    keywords: "حافظ راهنما نیت مراحل چطور فال بگیریم",
  },
  {
    group: "فال‌ها",
    title: "پرسش‌های رایج فال حافظ",
    description: "پاسخ پرسش‌های رایج درباره‌ی نیت، معنی و تعبیر غزل",
    href: "/fal/hafez#hafez-faq",
    keywords: "حافظ پرسش سوال رایج معنی تعبیر",
  },
  {
    group: "فال‌ها",
    title: "فال تاروت",
    description: "کشف پیام کارت‌های تاروت",
    href: "/fal/tarot",
    keywords: "تاروت کارت پیشگویی عشق آینده چیدمان",
  },
  {
    group: "فال‌ها",
    title: "فال قهوه",
    description: "تعبیر نقش‌های فنجان قهوه",
    href: "/fal/coffee",
    keywords: "قهوه فنجان نقش ته نشین کارت قهوه",
  },
  {
    group: "فال‌ها",
    title: "فال شمع",
    description: "نمادها و نشانه‌های شمع",
    href: "/fal/candle",
    keywords: "شمع آتش شعله دود موم فال شمع",
  },
  {
    group: "فال‌ها",
    title: "فال چای",
    description: "خواندن نشانه‌های فنجان چای",
    href: "/fal/tea",
    keywords: "چای فنجان نقش برگ فال چای",
  },
  {
    group: "فال‌ها",
    title: "فال روزانه",
    description: "پیام و فال روزانه",
    href: "/fal/daily",
    keywords: "روزانه امروز طالع روز پیام",
  },
  {
    group: "فال‌ها",
    title: "فال عشق",
    description: "دنیای احساسات و روابط",
    href: "/fal/love",
    keywords: "عشق عاشقانه رابطه احساسات ابجد",
  },
  {
    group: "فال‌ها",
    title: "فال ماه تولد",
    description: "ویژگی‌ها و نشانه‌های ماه تولد",
    href: "/fal/birth-month",
    keywords: "ماه تولد برج طالع بینی شخصیت",
  },
  {
    group: "فال‌ها",
    title: "استخاره",
    description: "تجربه استخاره و راهنمایی قرآنی",
    href: "/fal/istikhara",
    keywords: "استخاره قرآن قرآنی",
  },

  // تعبیر خواب
  {
    group: "تعبیر خواب",
    title: "تعبیر خواب با هوش مصنوعی",
    description: "خوابت را بنویس و تعبیر نمادینش را بخوان",
    href: "/tabir-khab/ai",
    keywords: "خواب رویا تعبیر رویا معبر رؤیا ai هوش مصنوعی چت",
  },
  {
    group: "تعبیر خواب",
    title: "دنیای خواب و نمادها",
    description: "دو مسیر تعبیر خواب: همراه هوشمند نیلوا‌مون یا کتابخانه‌ی نمادها",
    href: "/tabir-khab",
    keywords: "تعبیر خواب خواب دیدن نماد رویا",
  },
  {
    group: "تعبیر خواب",
    title: "کتابخانه‌ی تعبیر خواب",
    description: "نمادهای خواب بر اساس حروف الفبا و موضوع",
    href: "/tabir-khab/library",
    keywords: "کتابخانه نماد خواب حروف الفبا تعبیر",
  },

  // هوش مصنوعی و تقویم
  {
    group: "هوش مصنوعی",
    title: "هوش مصنوعی نیلوا‌مون",
    description: "قابلیت‌ها و تجربه‌های هوش مصنوعی",
    href: "/ai",
    keywords: "ai هوش مصنوعی دستیار هوشمند نیلوا چت",
  },
  {
    group: "تقویم",
    title: "تقویم سه‌گانه",
    description: "تاریخ امروز در تقویم شمسی، قمری و میلادی",
    href: "/calendar",
    keywords: "تقویم شمسی قمری میلادی تاریخ امروز مناسبت",
  },
  {
    group: "تقویم",
    title: "تبدیل تاریخ",
    description: "تبدیل تاریخ شمسی به میلادی و قمری، زیر تقویم",
    href: "/calendar#date-converter",
    keywords: "تبدیل تاریخ شمسی میلادی قمری تاریخ تولد",
  },
  {
    group: "تقویم",
    title: "تبدیل تاریخ شمسی و میلادی",
    description: "ابزار جداگانه‌ی تبدیل تاریخ",
    href: "/calendar/tabdil-tarikh",
    keywords: "تبدیل تاریخ شمسی میلادی قمری مبدل",
  },

  // روان‌شناسی و آشپزی (صفحه‌های اصلی)
  {
    group: "روان‌شناسی",
    title: "روان‌شناسی و خودشناسی",
    description:
      "مقاله‌ها و راهنماهایی درباره‌ی ذهن، احساسات و رابطه‌ها",
    href: "/psychology",
    keywords: "روانشناسی خودشناسی ذهن شخصیت رشد فردی سلامت روان",
  },
  {
    group: "روان‌شناسی",
    title: "آزمون‌های روان‌شناسی",
    description: "ساختار و معیارهای آزمون‌های معتبر",
    href: "/psychology/tests",
    keywords: "آزمون تست روانشناسی افسردگی اضطراب",
  },
  {
    group: "آشپزی",
    title: "آشپزی و دستور پخت",
    description: "دستور پخت غذاها و تجربه‌های روزمره",
    href: "/cooking",
    keywords: "آشپزی غذا دستور پخت سبک زندگی خانه آشپز",
  },

  // سایر
  {
    group: "مجله",
    title: "مجله نیلوا‌مون",
    description: "مطالب تازه، یادگیری و سبک زندگی",
    href: "/magazine",
    keywords: "مجله مقاله مطالب تازه یادگیری",
  },
  {
    group: "نمادها",
    title: "اطلس نمادها",
    description: "شناخت ریشه و مفهوم نمادها",
    href: "/atlas",
    keywords: "نماد نشانه اطلس دانشنامه نمادشناسی معنی سمبل",
  },
  {
    group: "نیلوا‌مون",
    title: "تجربه‌های نیلوا‌مون",
    description: "همه‌ی تجربه‌های سایت در یک نگاه",
    href: "/experiences",
    keywords: "تجربه تجربه‌ها سایت بخش‌ها",
  },
  {
    group: "نیلوا‌مون",
    title: "درباره نیلوا‌مون",
    description: "آشنایی با دنیای نیلوا‌مون",
    href: "/#about",
    keywords: "درباره ما معرفی نیلوا مون",
  },
  {
    group: "نیلوا‌مون",
    title: "ارتباط با ما",
    description: "راه‌های تماس با نیلوا‌مون",
    href: "/#contact",
    keywords: "تماس ارتباط پیام پشتیبانی",
  },
];

function buildContentItems(): SearchItem[] {
  const items: SearchItem[] = [];

  // اطلس: سه خانواده‌ی نماد و تک‌تک مدخل‌ها، پیوند به بخش همان خانواده.
  for (const category of ATLAS_CATEGORIES) {
    items.push({
      group: "اطلس نمادها",
      title: category.tab,
      description: category.summary,
      href: `/atlas#${category.id}`,
      keywords: `${category.heading} ${category.era} نماد نشانه`,
    });

    for (const entry of category.entries) {
      items.push({
        group: "اطلس نمادها",
        title: entry.name,
        description: entry.meaning,
        href: `/atlas#${category.id}`,
        keywords: `${category.tab} ${category.heading} نماد نشانه`,
      });
    }
  }

  // کتابخانه‌ی تعبیر خواب: موضوع‌ها، حروف و نمادهای منتشرشده.
  for (const category of dreamCategories) {
    items.push({
      group: "تعبیر خواب",
      title: `نمادهای خواب؛ ${category.title}`,
      description: `فهرست نمادهای خواب در موضوع ${category.title}`,
      href: `/tabir-khab/library/category/${category.slug}`,
      keywords: `تعبیر خواب رویا ${category.title}`,
    });
  }

  for (const letter of dreamLetters) {
    items.push({
      group: "تعبیر خواب",
      title: `نمادهای خواب با حرف ${letter.letter}`,
      description: `فهرست نمادهای خواب که با حرف ${letter.name} شروع می‌شوند`,
      href: `/tabir-khab/library/letter/${letter.slug}`,
      keywords: `تعبیر خواب رویا حرف ${letter.name} الفبا`,
    });
  }

  // فقط نمادهایی که مقاله‌ی منتشرشده دارند؛ پیش‌نویس‌ها ایندکس نمی‌شوند.
  for (const symbol of dreamSymbols.filter(isPublishedDreamSymbol)) {
    const name = dreamSymbolName(symbol);

    items.push({
      group: "تعبیر خواب",
      title: `تعبیر خواب ${name}`,
      description: `تعبیر خواب ${name}؛ ${symbol.titleTail}`,
      href: `/tabir-khab/library/symbol/${symbol.slug}`,
      keywords: `خواب رویا تعبیر ${name} ${symbol.category}`,
    });
  }

  // روان‌شناسی: دسته‌ها، مقاله‌ها و آزمون‌های منتشرشده.
  for (const category of psychologyCategories) {
    items.push({
      group: "روان‌شناسی",
      title: category.title,
      description: category.description,
      href: psychologyCategoryHref(category.slug),
      keywords: `روانشناسی ${category.short} ${category.title} ${category.h1}`,
    });
  }

  for (const article of psychologyArticles) {
    const category = psychologyCategories.find(
      (item) => item.slug === article.category
    );

    items.push({
      group: "روان‌شناسی",
      title: article.title,
      description: article.summary,
      href: `/psychology/articles/${article.slug}`,
      keywords: [
        "روانشناسی",
        "مقاله",
        category?.title,
        category?.short,
        ...(article.keywords ?? []),
        article.title,
      ]
        .filter(Boolean)
        .join(" "),
    });
  }

  for (const test of psychologyTests.filter((item) => item.status === "published")) {
    items.push({
      group: "روان‌شناسی",
      title: test.title,
      description: test.summary,
      href: `/psychology/tests/${test.slug}`,
      keywords: `آزمون تست روانشناسی ${test.title}`,
    });
  }

  // آشپزی: دسته‌ها، دستورها و مقاله‌ها.
  for (const category of cookingCategories) {
    items.push({
      group: "آشپزی",
      title: category.title,
      description: category.description,
      href: `/cooking/${category.slug}`,
      keywords: `آشپزی ${category.short} ${category.title} دستور پخت`,
    });
  }

  for (const recipe of recipes) {
    items.push({
      group: "آشپزی",
      title: recipe.title,
      description: recipe.summary ?? recipe.intro ?? recipe.title,
      href: `/cooking/recipes/${recipe.slug}`,
      keywords: `دستور پخت آشپزی ${recipe.category} ${(recipe.tags ?? []).join(" ")}`,
    });
  }

  for (const article of foodArticles) {
    items.push({
      group: "آشپزی",
      title: article.title,
      description: article.summary,
      href: `/cooking/articles/${article.slug}`,
      keywords: `آشپزی مقاله ${article.category}`,
    });
  }

  // موضوع‌های مجله.
  for (const topic of MAGAZINE_TOPICS) {
    items.push({
      group: "مجله",
      title: topic.title,
      description: topic.description,
      href: topic.href,
      keywords: `مجله ${topic.tag} ${topic.title}`,
    });
  }

  return items;
}

function uniqueByHrefAndTitle(items: SearchItem[]): SearchItem[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    const key = `${item.href}|${item.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** فهرست نهایی جست‌وجو؛ یک بار در زمان بارگذاری ساخته می‌شود. */
export const SEARCH_INDEX: SearchItem[] = uniqueByHrefAndTitle([
  ...PAGE_ITEMS,
  ...buildContentItems(),
]);
