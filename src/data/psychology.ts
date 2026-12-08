/*
  ساختار محتوای بخش روان‌شناسی.

  هیچ پرسشنامه، پرسش، کلید نمره‌گذاری یا تفسیر بالینی در این فایل
  وجود ندارد و نباید بدون متن معتبر و تأییدشده اضافه شود. آزمون‌ها در
  آرایه‌ی tests خالی می‌مانند تا زمانی که پرسش‌نامه‌ی رسمی و روش
  نمره‌گذاری آن آماده شود.
*/

export type PsychologyCategory = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: "mind" | "heart" | "wave" | "cloud" | "hands" | "compass" | "shield" | "masks" | "sprout" | "clipboard";
};

export type PsychologyArticle = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  image?: string;
  imageAlt?: string;
  sections: { heading: string; paragraphs: string[] }[];
  references?: { label: string; href?: string }[];
  related?: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes?: number;
};

/** پرسش‌های آزمون؛ فقط با متن معتبر پر می‌شود. */
export type TestQuestion = {
  id: string;
  text: string;
  options: { label: string; score: number }[];
};

export type TestScoreBand = {
  min: number;
  max: number;
  label: string;
  interpretation: string;
};

export type PsychologyTest = {
  slug: string;
  title: string;
  summary: string;
  /** نام سازنده و منبع پرسش‌نامه؛ اجباری برای انتشار. */
  instrument: string;
  source: string;
  administration: string;
  /** توضیح روش نمره‌گذاری؛ اجباری برای انتشار. */
  scoringNote: string;
  questions: TestQuestion[];
  bands: TestScoreBand[];
  publishedAt?: string;
  status: "draft" | "published";
  disclaimer: string;
};

export const psychologyCategories: PsychologyCategory[] = [
  {
    slug: "ravanshenasi-omoomi",
    title: "روان‌شناسی عمومی",
    short: "مفاهیم پایه",
    description:
      "مفاهیم بنیادی روان‌شناسی، فرایندهای ذهنی و آنچه برای فهم مطالب تخصصی‌تر لازم است.",
    icon: "mind",
  },
  {
    slug: "salamat-ravan",
    title: "سلامت روان",
    short: "مراقبت از ذهن",
    description:
      "موضوع‌هایی درباره‌ی حفظ و بهبود سلامت روان، خواب، استرس روزمره و مراجعه به موقع به متخصص.",
    icon: "heart",
  },
  {
    slug: "ezterab-va-estres",
    title: "اضطراب و استرس",
    short: "آرام‌سازی",
    description:
      "شناخت اضطراب، نشانه‌های آن و روش‌های کاهش استرس در زندگی روزمره؛ بدون جایگزینی درمان.",
    icon: "wave",
  },
  {
    slug: "afsordegi",
    title: "افسردگی",
    short: "شناخت و راه کمک",
    description:
      "اطلاعات آموزشی درباره‌ی افسردگی، تفاوت آن با غم معمول و مسیرهای کمک تخصصی.",
    icon: "cloud",
  },
  {
    slug: "raabete-attefi",
    title: "روابط عاطفی",
    short: "ارتباط سالم",
    description:
      "مرزها، گفت‌وگو، دلبستگی و الگوهای ارتباطی در رابطه‌های عاطفی و خانوادگی.",
    icon: "hands",
  },
  {
    slug: "khodshenasi",
    title: "خودشناسی",
    short: "شناخت خود",
    description:
      "پرسش‌هایی برای شناخت ارزش‌ها، نیازها و الگوهای رفتاری خود؛ نقطه‌ی شروع رشد شخصی.",
    icon: "compass",
  },
  {
    slug: "ezat-nafs",
    title: "عزت‌نفس و اعتمادبه‌نفس",
    short: "نگاه به خود",
    description:
      "تفاوت عزت‌نفس و اعتمادبه‌نفس، گفت‌وگوی درونی و شکل‌گیری نگاه سالم به خود.",
    icon: "shield",
  },
  {
    slug: "shakhsiat-shenasi",
    title: "شخصیت‌شناسی",
    short: "الگوهای شخصیت",
    description:
      "رویکردهای مختلف به شخصیت، تفاوت‌های فردی و کاربردهای آموزشی آن‌ها.",
    icon: "masks",
  },
  {
    slug: "roshd-fardi",
    title: "رشد فردی",
    short: "گام‌های کوچک",
    description:
      "هدف‌گذاری واقع‌بینانه، عادت‌سازی و مهارت‌های زندگی برای رشد پایدار و آرام.",
    icon: "sprout",
  },
  {
    slug: "testhaye-ravanshenasi",
    title: "تست‌های روان‌شناسی",
    short: "ارزیابی معتبر",
    description:
      "معرفی آزمون‌های معتبر و توضیح روش نمره‌گذاری؛ آزمون‌ها فقط با متن رسمی و تأییدشده منتشر می‌شوند.",
    icon: "clipboard",
  },
];

/** مقاله‌های منتشرشده. تا انتشار محتوای واقعی خالی می‌ماند. */
export const psychologyArticles: PsychologyArticle[] = [];

/**
 * آزمون‌های منتشرشده. عمداً خالی است.
 * فقط آزمون‌هایی با پرسش‌نامه‌ی معتبر، منبع مشخص و روش نمره‌گذاری درست
 * باید اینجا با status: "published" قرار بگیرند.
 */
export const psychologyTests: PsychologyTest[] = [];

export function getPsychologyCategory(slug: string) {
  return psychologyCategories.find((category) => category.slug === slug);
}

export function getPsychologyArticle(slug: string) {
  return psychologyArticles.find((article) => article.slug === slug);
}

export function getPsychologyTest(slug: string) {
  return psychologyTests.find(
    (test) => test.slug === slug && test.status === "published"
  );
}

export function psychologyArticlesInCategory(slug: string) {
  return psychologyArticles.filter((article) => article.category === slug);
}

export function publishedPsychologyTests() {
  return psychologyTests.filter((test) => test.status === "published");
}
