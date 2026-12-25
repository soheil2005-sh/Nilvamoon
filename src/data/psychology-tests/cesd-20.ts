/*
  CES-D — داده‌های آزمون

  پرسشنامه‌ی ۲۰ سؤالی CES-D برای بررسی فراوانی نشانه‌های مرتبط با خلق و
  احساسات در هفته‌ی گذشته است. چهار پرسش مثبت (۴، ۸، ۱۲ و ۱۶) نمره‌گذاری
  برعکس دارند. منطق نمره‌گذاری در src/lib/cesd20.ts قرار دارد.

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

export const CESD_TOTAL_QUESTIONS = 20;
export const CESD_MAX_SCORE = 60;
export const CESD_THRESHOLD = 16;
/** پرسش‌های مثبت که نمره‌گذاری آن‌ها برعکس محاسبه می‌شود. */
export const CESD_REVERSE_ITEMS: readonly number[] = [4, 8, 12, 16];

export const CESD_OPTIONS: readonly TestOption[] = [
  { score: 0, label: "کمتر از یک روز" },
  { score: 1, label: "۱ تا ۲ روز" },
  { score: 2, label: "۳ تا ۴ روز" },
  { score: 3, label: "۵ تا ۷ روز" },
];

export const CESD_QUESTIONS: readonly ScreeningQuestion[] = [
  {
    number: 1,
    text: "چیزهایی ناراحتم می‌کردند که معمولاً ناراحتم نمی‌کنند.",
  },
  {
    number: 2,
    text: "اشتها نداشتم و میلی به غذا خوردن در خودم احساس نمی‌کردم.",
  },
  {
    number: 3,
    text: "حتی با کمک خانواده یا دوستانم نمی‌توانستم احساس غم و ناراحتی را از خودم دور کنم.",
  },
  {
    number: 4,
    text: "احساس می‌کردم به اندازه‌ی دیگران ارزشمند و خوب هستم.",
  },
  {
    number: 5,
    text: "برای تمرکز کردن روی کاری که انجام می‌دادم مشکل داشتم.",
  },
  { number: 6, text: "احساس افسردگی داشتم." },
  {
    number: 7,
    text: "احساس می‌کردم انجام دادن هر کاری برایم به تلاش زیادی نیاز دارد.",
  },
  { number: 8, text: "به آینده امیدوار بودم." },
  { number: 9, text: "فکر می‌کردم زندگی‌ام شکست‌خورده بوده است." },
  { number: 10, text: "احساس ترس داشتم." },
  { number: 11, text: "خوابم آرام و راحت نبود." },
  { number: 12, text: "احساس شادی داشتم." },
  { number: 13, text: "کمتر از حد معمول صحبت می‌کردم." },
  { number: 14, text: "احساس تنهایی می‌کردم." },
  {
    number: 15,
    text: "احساس می‌کردم دیگران با من رفتار دوستانه‌ای ندارند.",
  },
  { number: 16, text: "از زندگی لذت می‌بردم." },
  { number: 17, text: "دچار گریه یا میل شدید به گریه می‌شدم." },
  { number: 18, text: "احساس غمگینی داشتم." },
  {
    number: 19,
    text: "احساس می‌کردم دیگران از من خوششان نمی‌آید.",
  },
  {
    number: 20,
    text: "برای شروع کردن کارها و به حرکت افتادن مشکل داشتم.",
  },
];

export const CESD_BANDS: readonly InterpretationBand[] = [
  {
    min: 0,
    max: 15,
    label: "پایین‌تر از آستانه‌ی رایج غربالگری",
    interpretation:
      "امتیاز تو پایین‌تر از آستانه‌ی رایج غربالگری CES-D قرار دارد. در پاسخ‌هایت، نشانه‌های مورد بررسی با فراوانی کمتری گزارش شده‌اند. با این حال، یک امتیاز به‌تنهایی تمام وضعیت روانی تو را نشان نمی‌دهد و نمی‌تواند جایگزین شناخت شرایط شخصی و ارزیابی تخصصی باشد.",
  },
  {
    min: 16,
    max: 60,
    label: "بالاتر از آستانه‌ی رایج غربالگری",
    interpretation:
      "امتیاز تو به آستانه‌ی رایج غربالگری CES-D رسیده یا از آن بالاتر است. این نتیجه می‌تواند نشان‌دهنده‌ی تجربه‌ی مکررتر نشانه‌هایی مانند غمگینی، کاهش انگیزه، احساس تنهایی یا دشواری در انجام فعالیت‌های روزمره باشد. بهتر است این نتیجه را در کنار شرایط زندگی و تجربه‌های شخصی‌ات بررسی کنی و در صورت تداوم نشانه‌ها از متخصص سلامت روان کمک بگیری.",
  },
];

export const CESD_GUIDE: readonly GuideCard[] = [
  {
    icon: "mind",
    title: "این آزمون چه چیزی را می‌سنجد؟",
    text: "CES-D برای بررسی فراوانی تجربه‌هایی مانند غمگینی، احساس تنهایی، کاهش انگیزه، دشواری در تمرکز و برخی تغییرات خلقی طراحی شده است. این پرسشنامه تجربه‌های هفته‌ی گذشته را بررسی می‌کند.",
  },
  {
    icon: "clipboard",
    title: "چطور به سؤال‌ها پاسخ بدهی؟",
    text: "هر عبارت را با توجه به تجربه‌ی واقعی خودت در هفت روز گذشته پاسخ بده. گزینه‌ای را انتخاب کن که تعداد روزهایی را که آن تجربه داشته‌ای بهتر نشان می‌دهد. تلاش نکن پاسخ‌ها را بر اساس چیزی که فکر می‌کنی باید احساس کنی انتخاب کنی.",
  },
  {
    icon: "book",
    title: "نمره‌ها چگونه محاسبه می‌شوند؟",
    text: "هر سؤال بین صفر تا سه امتیاز دارد. در چهار سؤال مثبت، جهت نمره‌گذاری برعکس می‌شود. مجموع امتیازهای اصلاح‌شده بین صفر تا ۶۰ خواهد بود.",
  },
  {
    icon: "compass",
    title: "نتیجه را چگونه بخوانی؟",
    text: "امتیاز ۱۶ یا بالاتر یک آستانه‌ی رایج برای غربالگری است. این عدد به‌تنهایی به معنای تشخیص افسردگی نیست و باید در کنار شرایط فردی و ارزیابی تخصصی در نظر گرفته شود.",
  },
  {
    icon: "shield",
    title: "محدودیت‌های آزمون",
    text: "این پرسشنامه تنها بخشی از تجربه‌های روانی تو را در یک بازه‌ی زمانی مشخص بررسی می‌کند. نتیجه‌ی آن نمی‌تواند جایگزین مصاحبه‌ی تخصصی، بررسی شرایط زندگی یا ارزیابی روان‌شناس و روان‌پزشک شود.",
  },
];

export const CESD_NEXT_STEPS: readonly string[] = [
  "یک روال روزانه‌ی ساده و در دسترس برای خودت بساز.",
  "با فردی که به او اعتماد داری در ارتباط بمان.",
  "تا حد امکان ساعت خواب و بیداری‌ات را منظم نگه دار.",
  "کارهای سنگین را به قدم‌های کوچک‌تر تقسیم کن.",
  "اگر نشانه‌ها ادامه پیدا کردند یا زندگی روزمره‌ات را مختل کردند، درباره‌ی آن با متخصص سلامت روان صحبت کن.",
];

export const CESD_READING: readonly ReadingLink[] = [
  {
    key: "depression",
    label: "افسردگی و سلامت روان",
    description: "مقاله‌های آموزشی درباره‌ی سلامت روان و مراقبت از خلق.",
    href: "/psychology/salamat-ravan",
  },
  {
    key: "anxiety",
    label: "اضطراب و استرس",
    description: "شناخت نشانه‌های اضطراب و روش‌های آرام‌سازی.",
    href: "/psychology/ezterab-va-estres",
  },
  {
    key: "stress",
    label: "خودشناسی و شناخت احساسات",
    description: "پرسش‌هایی برای فهم بهتر احساسات و نیازهای خود.",
    href: "/psychology/khodshenasi",
  },
];

export const CESD_SAFETY_NOTE =
  "این پرسشنامه ابزار غربالگری و خودشناسی است، نه وسیله‌ی تشخیص پزشکی یا روان‌شناختی. اگر نشانه‌ها ادامه‌دار هستند یا زندگی روزمره‌ات را مختل کرده‌اند، بهتر است برای ارزیابی دقیق‌تر با روان‌شناس یا متخصص سلامت روان صحبت کنی.";

export const CESD_URGENT_NOTE =
  "اگر احساس می‌کنی در خطر فوری هستی یا ممکن است به خودت آسیب بزنی، با اورژانس اجتماعی ۱۲۳ تماس بگیر.";

export const CESD_CONTENT: ScreeningTestContent = {
  slug: "cesd-20",
  badge: "CES-D",
  heroTitle: "پرسشنامه افسردگی CES-D",
  heroDescription:
    "گاهی شناختن حال و احساسات خودمان آسان نیست. پرسشنامه CES-D کمک می‌کند فراوانی برخی تجربه‌های مرتبط با خلق و احساسات را در هفته‌ی گذشته مرور کنی.",
  heroImage: "/images/psychology/tests/cesd-20-hero.webp",
  heroImageAlt: "تصویرسازی معرفی پرسشنامه افسردگی CES-D",
  cardImage: "/images/psychology/tests/cesd-20-card.webp",
  questionLabel: "۲۰ سؤال",
  timeLabel: "حدود ۵ تا ۱۰ دقیقه",
  timeReference: "هفته‌ی گذشته",
  instructions:
    "عبارت‌های زیر درباره‌ی احساسات و تجربه‌های تو در هفته‌ی گذشته هستند. برای هر عبارت، مشخص کن در چند روز از این هفته چنین احساسی داشته‌ای. پاسخ درست یا غلطی وجود ندارد؛ فقط تجربه‌ی واقعی خودت را در نظر بگیر.",
  options: CESD_OPTIONS,
  questions: CESD_QUESTIONS,
  testSectionEyebrow: "پرسش‌نامه‌ی CES-D",
  testSectionTitle: "به تجربه‌ی هفته‌ی گذشته‌ات فکر کن",
  testSectionLead:
    "هر بار یک عبارت نمایش داده می‌شود. گزینه‌ای را انتخاب کن که تعداد روزهایی را که آن تجربه را داشته‌ای بهتر نشان می‌دهد. پس از انتخاب، پاسخ را با دکمه‌ی «ثبت پاسخ و ادامه» ثبت کن تا سؤال بعدی نمایش داده شود. در صورت نیاز می‌توانی به سؤال قبلی برگردی و پاسخت را تغییر بدهی.",
  guideTitle: "راهنمای آزمون و نحوه‌ی پاسخ‌گویی",
  guide: CESD_GUIDE,
  bands: CESD_BANDS,
  thresholdNote:
    "امتیاز ۱۶ یک آستانه‌ی رایج برای غربالگری است، نه مرز قطعی تشخیص افسردگی.",
  overallIntro:
    "این نتیجه بر اساس پاسخ‌های تو درباره‌ی تجربه‌های هفته‌ی گذشته محاسبه شده است. امتیاز CES-D نشان می‌دهد نشانه‌های مورد بررسی با چه فراوانی تجربه شده‌اند. این نتیجه برای شناخت بهتر وضعیت فعلی توست و به‌تنهایی تشخیص افسردگی محسوب نمی‌شود.",
  nextSteps: CESD_NEXT_STEPS,
  reading: CESD_READING,
  disclaimer: CESD_SAFETY_NOTE,
  urgentNote: CESD_URGENT_NOTE,
  resultKicker: "نتیجه‌ی آزمون CES-D",
  resultTitle: "نتیجه‌ی آزمون افسردگی CES-D",
  resultTone: "depression",
  threshold: CESD_THRESHOLD,
  maxScore: CESD_MAX_SCORE,
  incompleteMessage: "برای محاسبه‌ی نتیجه، باید به همه‌ی ۲۰ سؤال پاسخ داده باشی.",
  scoreErrorMessage: "محاسبه‌ی نتیجه کامل نشد. لطفاً پاسخ‌ها را یک بار دیگر ثبت کن.",
};

/** نمای عمومی آزمون برای فهرست آزمون‌ها و مسیر /psychology/tests/cesd-20. */
export const cesd20Test: PsychologyTest = {
  slug: CESD_CONTENT.slug,
  kind: "cesd20",
  badge: CESD_CONTENT.badge,
  cardMeta: "۲۰ سؤال · حدود ۵ تا ۱۰ دقیقه",
  title: CESD_CONTENT.heroTitle,
  seoTitle: "تست افسردگی CES-D آنلاین | پرسشنامه ۲۰ سؤالی",
  metaDescription:
    "با آزمون CES-D و پاسخ به ۲۰ سؤال، فراوانی نشانه‌های مرتبط با خلق و احساسات خود را در هفته‌ی گذشته بررسی کن و نتیجه را همراه با راهنمای تفسیر ببین.",
  summary:
    "با پاسخ به ۲۰ سؤال، فراوانی نشانه‌های مرتبط با خلق و احساساتت را در هفته‌ی گذشته بررسی کن.",
  instrument: "Center for Epidemiologic Studies Depression Scale (CES-D)",
  source: "پرسشنامه‌ی افسردگی CES-D",
  administration: "۲۰ سؤال · حدود ۵ تا ۱۰ دقیقه",
  estimatedMinutes: 8,
  scoringNote:
    "هر سؤال بین ۰ تا ۳ امتیاز دارد. در چهار سؤال مثبت (۴، ۸، ۱۲ و ۱۶) جهت نمره‌گذاری برعکس می‌شود و مجموع امتیازهای اصلاح‌شده بین ۰ تا ۶۰ قرار می‌گیرد.",
  questions: CESD_QUESTIONS.map((question) => ({
    id: `cesd20-${question.number}`,
    text: question.text,
    options: CESD_OPTIONS.map((option) => ({
      label: option.label,
      score: option.score,
    })),
  })),
  bands: CESD_BANDS.map((band) => ({
    min: band.min,
    max: band.max,
    label: band.label,
    interpretation: band.interpretation,
  })),
  status: "published",
  disclaimer: CESD_SAFETY_NOTE,
};
