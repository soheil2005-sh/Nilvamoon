/*
  منطق نمره‌گذاری DASS-42.

  نمره‌ی هر حوزه جداگانه از جمع پاسخ‌های همان حوزه به دست می‌آید.
  نمره‌ی کل ۴۲ پرسش محاسبه نمی‌شود و نمره‌ها در ۲ ضرب نمی‌شوند.
  هیچ پاسخی غایب با صفر جایگزین نمی‌شود؛ همه‌ی ۴۲ پاسخ باید ثبت شده باشند.
*/

import {
  DASS42_DOMAINS,
  DASS42_MAX_SCORE,
  DASS42_OPTIONS,
  DASS42_TOTAL_QUESTIONS,
  type Dass42Band,
  type Dass42DomainKey,
} from "@/data/psychology-tests/dass-42";

export type Dass42Answers = Record<number, number>;

export type Dass42DomainResult = {
  key: Dass42DomainKey;
  title: string;
  description: string;
  icon: "cloud" | "wave" | "heart";
  score: number;
  maxScore: number;
  band: Dass42Band;
  /** تعداد پرسش‌های پاسخ‌داده‌شده در این حوزه */
  answered: number;
  /** تعداد کل پرسش‌های این حوزه */
  questionCount: number;
  /** پیشنهادهای عمومی مراقبت از خود برای این حوزه */
  nextSteps: readonly string[];
};

const VALID_SCORES = new Set(DASS42_OPTIONS.map((option) => option.score));

/**
 * نمره‌ی سه حوزه را جداگانه محاسبه می‌کند.
 * فقط وقتی همه‌ی ۴۲ پرسش پاسخ معتبر دارند نتیجه برمی‌گرداند.
 */
export function scoreDass42(answers: Dass42Answers): Dass42DomainResult[] {
  for (let questionNumber = 1; questionNumber <= DASS42_TOTAL_QUESTIONS; questionNumber += 1) {
    const value = answers[questionNumber];

    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`پاسخ پرسش ${questionNumber} ثبت نشده است.`);
    }

    if (!VALID_SCORES.has(value as 0 | 1 | 2 | 3)) {
      throw new Error(`پاسخ پرسش ${questionNumber} معتبر نیست.`);
    }
  }

  return DASS42_DOMAINS.map((domain) => {
    const score = domain.questionNumbers.reduce(
      (sum, questionNumber) => sum + answers[questionNumber],
      0
    );

    const band = domain.bands.find(
      (item) => score >= item.min && score <= item.max
    );

    if (!band) {
      throw new Error(`بازه‌ی شدت برای حوزه‌ی ${domain.title} پیدا نشد.`);
    }

    return {
      key: domain.key,
      title: domain.title,
      description: domain.description,
      icon: domain.icon,
      score,
      maxScore: DASS42_MAX_SCORE,
      band,
      answered: domain.questionNumbers.length,
      questionCount: domain.questionNumbers.length,
      nextSteps: domain.nextSteps,
    };
  });
}
