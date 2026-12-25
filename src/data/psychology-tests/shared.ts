/*
  نوع‌های مشترک آزمون‌های غربالگری روان‌شناسی (CES-D و GAD-7).

  داده‌ی پرسش‌ها، گزینه‌ها، بازه‌های تفسیر و متن راهنما در فایل‌های
  جداگانه نگه‌داری می‌شوند و منطق نمره‌گذاری در src/lib قرار دارد.
*/

export type TestOption = {
  score: 0 | 1 | 2 | 3;
  label: string;
};

export type ScreeningQuestion = {
  number: number;
  text: string;
  /** پرسش تکمیلی (مثل سؤال تأثیر عملکردی GAD-7) در نمره محاسبه نمی‌شود. */
  group?: "scored" | "supplementary";
  /** توضیح کوتاه زیر متن پرسش. */
  note?: string;
  /** نمایش نشان امتیاز کنار گزینه؛ برای پرسش‌های بدون نمره خاموش است. */
  showScoreBadge?: boolean;
  /** اگر پاسخ دادن به این پرسش اختیاری باشد. */
  optional?: boolean;
  /** گزینه‌های اختصاصی همین پرسش؛ در نبود آن از گزینه‌های آزمون استفاده می‌شود. */
  options?: readonly TestOption[];
};

export type InterpretationBand = {
  min: number;
  max: number;
  label: string;
  interpretation: string;
};

export type GuideCard = {
  icon: string;
  title: string;
  text: string;
};

export type ReadingLink = {
  key: "depression" | "anxiety" | "stress";
  label: string;
  description: string;
  href: string;
};

export type ScreeningTestContent = {
  slug: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  cardImage: string;
  questionLabel: string;
  timeLabel: string;
  timeReference: string;
  instructions: string;
  options: readonly TestOption[];
  questions: readonly ScreeningQuestion[];
  testSectionEyebrow: string;
  testSectionTitle: string;
  testSectionLead: string;
  guideTitle: string;
  guide: readonly GuideCard[];
  bands: readonly InterpretationBand[];
  thresholdNote: string;
  overallIntro: string;
  nextSteps: readonly string[];
  reading: readonly ReadingLink[];
  disclaimer: string;
  urgentNote: string;
  resultKicker: string;
  resultTitle: string;
  resultTone: "depression" | "anxiety";
  /** آستانه‌ی غربالگری روی نوار امتیاز؛ فقط وقتی نمایش داده می‌شود. */
  threshold?: number;
  maxScore: number;
  incompleteMessage: string;
  scoreErrorMessage: string;
};
