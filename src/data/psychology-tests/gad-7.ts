/*
  GAD-7 — داده‌های آزمون

  هفت پرسش نمره‌دار (۰ تا ۳) و یک پرسش تکمیلی درباره‌ی تأثیر عملکردی.
  پرسش تکمیلی در نمره‌ی GAD-7 محاسبه نمی‌شود. منطق نمره‌گذاری در
  src/lib/gad7.ts قرار دارد.

  این ابزار غربالگری و خودشناسی است و جایگزین تشخیص تخصصی نیست.
*/

import type { PsychologyTest } from "../psychology";
import type {
  GuideCard,
  InterpretationBand,
  ReadingLink,
  ScreeningQuestion,
  ScreeningTestContent,
  TestOption,
} from "./shared";

export const GAD7_SCORED_QUESTIONS = 7;
export const GAD7_MAX_SCORE = 21;
export const GAD7_THRESHOLD = 10;

export const GAD7_OPTIONS: readonly TestOption[] = [
  { score: 0, label: "اصلاً" },
  { score: 1, label: "چند روز" },
  { score: 2, label: "بیش از نیمی از روزها" },
  { score: 3, label: "تقریباً هر روز" },
];

export const GAD7_IMPACT_OPTIONS: readonly TestOption[] = [
  { score: 0, label: "اصلاً دشوار نکرده‌اند" },
  { score: 1, label: "تا حدی دشوار کرده‌اند" },
  { score: 2, label: "خیلی دشوار کرده‌اند" },
  { score: 3, label: "بسیار شدید دشوار کرده‌اند" },
];

export const GAD7_IMPACT_QUESTION: ScreeningQuestion = {
  number: 8,
  group: "supplementary",
  optional: true,
  showScoreBadge: false,
  options: GAD7_IMPACT_OPTIONS,
  text: "این مشکلات چقدر انجام کارها، رسیدگی به امور خانه یا ارتباط با دیگران را برایت دشوار کرده‌اند؟",
  note: "این سؤال در نمره‌ی GAD-7 محاسبه نمی‌شود و فقط برای شناخت بهتر تأثیر نشانه‌ها روی زندگی روزمره است.",
};

export const GAD7_QUESTIONS: readonly ScreeningQuestion[] = [
  { number: 1, text: "احساس عصبی بودن، اضطراب یا تنش داشتم." },
  { number: 2, text: "نمی‌توانستم نگرانی‌هایم را متوقف یا کنترل کنم." },
  { number: 3, text: "درباره‌ی موضوعات مختلف بیش از اندازه نگران می‌شدم." },
  { number: 4, text: "برای آرام شدن و ریلکس کردن مشکل داشتم." },
  {
    number: 5,
    text: "آن‌قدر بی‌قرار بودم که نشستن در یک جا برایم دشوار می‌شد.",
  },
  { number: 6, text: "به‌راحتی عصبانی یا تحریک‌پذیر می‌شدم." },
  {
    number: 7,
    text: "احساس ترس داشتم؛ انگار قرار بود اتفاق بدی رخ دهد.",
  },
  GAD7_IMPACT_QUESTION,
];

export const GAD7_BANDS: readonly InterpretationBand[] = [
  {
    min: 0,
    max: 4,
    label: "حداقل",
    interpretation:
      "امتیاز تو در محدوده‌ی حداقل قرار دارد. پاسخ‌هایت نشان می‌دهند نشانه‌های مورد بررسی در دو هفته‌ی گذشته با فراوانی کمی تجربه شده‌اند. این نتیجه به معنای نبود کامل اضطراب نیست؛ تجربه‌ی هر فرد به شرایط و موقعیت‌های زندگی او بستگی دارد.",
  },
  {
    min: 5,
    max: 9,
    label: "خفیف",
    interpretation:
      "امتیاز تو در محدوده‌ی خفیف قرار دارد. ممکن است گاهی نگرانی، تنش یا دشواری در آرام شدن را تجربه کرده باشی. توجه به موقعیت‌هایی که این احساسات را بیشتر می‌کنند و مراقبت از زمان استراحت می‌تواند مفید باشد.",
  },
  {
    min: 10,
    max: 14,
    label: "متوسط",
    interpretation:
      "امتیاز تو در محدوده‌ی متوسط قرار دارد. پاسخ‌هایت نشان می‌دهند نشانه‌های اضطراب و نگرانی نسبتاً بیشتر از محدوده‌ی حداقل تجربه شده‌اند. اگر این وضعیت روی خواب، تمرکز، روابط یا فعالیت‌های روزمره اثر گذاشته، گفت‌وگو با متخصص سلامت روان می‌تواند به شناخت بهتر شرایط کمک کند.",
  },
  {
    min: 15,
    max: 21,
    label: "شدید",
    interpretation:
      "امتیاز تو در محدوده‌ی شدید قرار دارد. این نتیجه نشان می‌دهد نشانه‌های بررسی‌شده در دو هفته‌ی گذشته با فراوانی زیادی گزارش شده‌اند. بهتر است این تجربه را جدی بگیری و برای ارزیابی دقیق‌تر و دریافت حمایت مناسب با متخصص سلامت روان صحبت کنی. این امتیاز به‌تنهایی تشخیص اختلال اضطرابی نیست.",
  },
];

export const GAD7_GUIDE: readonly GuideCard[] = [
  {
    icon: "mind",
    title: "این آزمون چه چیزی را می‌سنجد؟",
    text: "GAD-7 فراوانی نشانه‌هایی مانند نگرانی مداوم، دشواری در کنترل نگرانی، تنش، بی‌قراری و تحریک‌پذیری را در دو هفته‌ی گذشته بررسی می‌کند.",
  },
  {
    icon: "clipboard",
    title: "چطور به سؤال‌ها پاسخ بدهی؟",
    text: "به هر عبارت بر اساس تعداد دفعاتی که در دو هفته‌ی گذشته آن را تجربه کرده‌ای پاسخ بده. پاسخ‌ها باید منعکس‌کننده‌ی تجربه‌ی واقعی تو باشند، نه برداشت دیگران از وضعیتت.",
  },
  {
    icon: "book",
    title: "نمره‌ها چگونه محاسبه می‌شوند؟",
    text: "هر یک از هفت سؤال بین صفر تا سه امتیاز دارد. مجموع امتیازها بین صفر تا ۲۱ قرار می‌گیرد. امتیاز بالاتر به معنای گزارش فراوانی بیشتر نشانه‌های مورد بررسی است.",
  },
  {
    icon: "compass",
    title: "نتیجه را چگونه بخوانی؟",
    text: "نتیجه در چهار محدوده‌ی حداقل، خفیف، متوسط و شدید نمایش داده می‌شود. امتیاز ۱۰ یا بالاتر معمولاً می‌تواند نشانه‌ای برای بررسی دقیق‌تر باشد؛ اما به‌تنهایی تشخیص اختلال اضطرابی نیست.",
  },
  {
    icon: "shield",
    title: "محدودیت‌های آزمون",
    text: "GAD-7 یک ابزار غربالگری است. این پرسشنامه تمام علت‌های احتمالی اضطراب یا شرایط جسمی و روانی را بررسی نمی‌کند. برای ارزیابی دقیق‌تر باید شرایط فردی و نظر متخصص نیز در نظر گرفته شود.",
  },
];

export const GAD7_NEXT_STEPS: readonly string[] = [
  "موقعیت‌هایی را که نگرانی را بیشتر می‌کنند شناسایی کن.",
  "وقتی نگرانی شدت گرفت، چند نفس آرام و راحت بکش.",
  "منابع فشار قابل‌اجتناب را در روزهای شلوغ کم کن.",
  "به خواب و زمان بازیابی‌ات اهمیت بده.",
  "اگر اضطراب روی زندگی روزمره‌ات اثر گذاشته، از متخصص سلامت روان کمک بگیر.",
];

export const GAD7_READING: readonly ReadingLink[] = [
  {
    key: "anxiety",
    label: "اضطراب و استرس",
    description: "شناخت نشانه‌های اضطراب و روش‌های آرام‌سازی.",
    href: "/psychology/ezterab-va-estres",
  },
  {
    key: "depression",
    label: "افسردگی و سلامت روان",
    description: "مقاله‌های آموزشی درباره‌ی سلامت روان و مراقبت از خلق.",
    href: "/psychology/salamat-ravan",
  },
  {
    key: "stress",
    label: "خودشناسی و شناخت احساسات",
    description: "پرسش‌هایی برای فهم بهتر احساسات و نیازهای خود.",
    href: "/psychology/khodshenasi",
  },
];

export const GAD7_SAFETY_NOTE =
  "این پرسشنامه ابزار غربالگری و خودشناسی است، نه وسیله‌ی تشخیص پزشکی یا روان‌شناختی. اگر نشانه‌ها ادامه‌دار هستند یا زندگی روزمره‌ات را مختل کرده‌اند، بهتر است برای ارزیابی دقیق‌تر با روان‌شناس یا متخصص سلامت روان صحبت کنی.";

export const GAD7_URGENT_NOTE =
  "اگر احساس می‌کنی در خطر فوری هستی یا ممکن است به خودت آسیب بزنی، با اورژانس اجتماعی ۱۲۳ تماس بگیر.";

export const GAD7_CONTENT: ScreeningTestContent = {
  slug: "gad-7",
  badge: "GAD-7",
  heroTitle: "پرسشنامه اضطراب فراگیر GAD-7",
  heroDescription:
    "نگرانی و تنش گاهی بخشی از زندگی روزمره می‌شوند. پرسشنامه GAD-7 کمک می‌کند میزان فراوانی برخی نشانه‌های اضطراب را در دو هفته‌ی گذشته بررسی کنی.",
  /*
    تصویر قهرمان اختصاصی GAD-7 هنوز ساخته نشده است؛ تا آن زمان از تصویر
    کارت تأییدشده‌ی همین آزمون استفاده می‌شود (همان تصویری که پیش‌تر
    fallback موجود در ScreeningExperience نمایش می‌داد).
  */
  heroImage: "/images/psychology/tests/gad-7-card.webp",
  heroImageAlt: "تصویرسازی معرفی پرسشنامه اضطراب فراگیر GAD-7",
  cardImage: "/images/psychology/tests/gad-7-card.webp",
  questionLabel: "۷ سؤال اصلی",
  timeLabel: "حدود ۳ تا ۵ دقیقه",
  timeReference: "دو هفته‌ی گذشته",
  instructions:
    "در این بخش، درباره‌ی تجربه‌ی تو از نگرانی و اضطراب در دو هفته‌ی گذشته سؤال می‌شود. برای هر عبارت مشخص کن که در این مدت چند وقت یک‌بار با آن روبه‌رو بوده‌ای.",
  options: GAD7_OPTIONS,
  questions: GAD7_QUESTIONS,
  testSectionEyebrow: "پرسش‌نامه‌ی GAD-7",
  testSectionTitle: "به تجربه‌ی دو هفته‌ی گذشته‌ات فکر کن",
  testSectionLead:
    "هر بار یک عبارت نمایش داده می‌شود. گزینه‌ای را انتخاب کن که فراوانی آن تجربه را در دو هفته‌ی گذشته بهتر نشان می‌دهد. پس از انتخاب، پاسخ را با دکمه‌ی «ثبت پاسخ و ادامه» ثبت کن تا سؤال بعدی نمایش داده شود. در صورت نیاز می‌توانی به سؤال قبلی برگردی و پاسخت را تغییر بدهی.",
  guideTitle: "راهنمای آزمون و نحوه‌ی پاسخ‌گویی",
  guide: GAD7_GUIDE,
  bands: GAD7_BANDS,
  thresholdNote:
    "امتیاز ۱۰ یا بالاتر معمولاً نشانه‌ای برای بررسی دقیق‌تر اضطراب است؛ اما به‌تنهایی تشخیص پزشکی یا روان‌شناختی محسوب نمی‌شود.",
  overallIntro:
    "این نتیجه بر اساس پاسخ‌های تو درباره‌ی تجربه‌ی اضطراب و نگرانی در دو هفته‌ی گذشته محاسبه شده است. امتیاز GAD-7 میزان فراوانی نشانه‌های بررسی‌شده را نشان می‌دهد و به‌تنهایی برای تشخیص اختلال اضطرابی کافی نیست.",
  nextSteps: GAD7_NEXT_STEPS,
  reading: GAD7_READING,
  disclaimer: GAD7_SAFETY_NOTE,
  urgentNote: GAD7_URGENT_NOTE,
  resultKicker: "نتیجه‌ی آزمون GAD-7",
  resultTitle: "نتیجه‌ی آزمون اضطراب GAD-7",
  resultTone: "anxiety",
  maxScore: GAD7_MAX_SCORE,
  incompleteMessage:
    "برای محاسبه‌ی نتیجه، باید به همه‌ی ۷ سؤال اصلی پاسخ داده باشی.",
  scoreErrorMessage: "محاسبه‌ی نتیجه کامل نشد. لطفاً پاسخ‌ها را یک بار دیگر ثبت کن.",
};

/** نمای عمومی آزمون برای فهرست آزمون‌ها و مسیر /psychology/tests/gad-7. */
export const gad7Test: PsychologyTest = {
  slug: GAD7_CONTENT.slug,
  kind: "gad7",
  badge: GAD7_CONTENT.badge,
  cardMeta: "۷ سؤال · حدود ۳ تا ۵ دقیقه",
  title: GAD7_CONTENT.heroTitle,
  seoTitle: "تست اضطراب GAD-7 آنلاین | پرسشنامه اضطراب فراگیر",
  metaDescription:
    "با آزمون GAD-7 میزان تجربه‌ی نگرانی و نشانه‌های اضطراب را در دو هفته‌ی گذشته بررسی کن و نتیجه را همراه با توضیحات و راهنمای کاربردی ببین.",
  summary:
    "با پاسخ به ۷ سؤال، میزان تجربه‌ی نگرانی و نشانه‌های اضطراب را در دو هفته‌ی گذشته بررسی کن.",
  instrument: "Generalized Anxiety Disorder-7 (GAD-7)",
  source: "مقیاس اختلال اضطراب فراگیر (GAD-7)",
  administration: "۷ سؤال اصلی · حدود ۳ تا ۵ دقیقه",
  estimatedMinutes: 4,
  scoringNote:
    "هر یک از هفت پرسش اصلی بین ۰ تا ۳ امتیاز دارد و مجموع امتیازها بین ۰ تا ۲۱ محاسبه می‌شود. پرسش تکمیلی درباره‌ی تأثیر عملکردی در نمره محاسبه نمی‌شود.",
  questions: GAD7_QUESTIONS.filter((question) => question.group !== "supplementary").map(
    (question) => ({
      id: `gad7-${question.number}`,
      text: question.text,
      options: GAD7_OPTIONS.map((option) => ({
        label: option.label,
        score: option.score,
      })),
    })
  ),
  bands: GAD7_BANDS.map((band) => ({
    min: band.min,
    max: band.max,
    label: band.label,
    interpretation: band.interpretation,
  })),
  status: "published",
  disclaimer: GAD7_SAFETY_NOTE,
};
