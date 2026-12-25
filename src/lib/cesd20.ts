/*
  منطق نمره‌گذاری CES-D (۲۰ پرسش، بازه‌ی ۰ تا ۶۰).

  چهار پرسش مثبت (۴، ۸، ۱۲ و ۱۶) نمره‌گذاری برعکس دارند:
  پاسخ ۰ → ۳، پاسخ ۱ → ۲، پاسخ ۲ → ۱، پاسخ ۳ → ۰.
  بقیه‌ی پرسش‌ها مستقیم جمع می‌شوند. هیچ پاسخی غایب با صفر جایگزین نمی‌شود.
*/

import {
  CESD_BANDS,
  CESD_MAX_SCORE,
  CESD_OPTIONS,
  CESD_REVERSE_ITEMS,
  CESD_TOTAL_QUESTIONS,
} from "@/data/psychology-tests/cesd-20";
import type { InterpretationBand } from "@/data/psychology-tests/shared";

export type Cesd20Answers = Record<number, number>;

export type Cesd20Result = {
  score: number;
  maxScore: number;
  band: InterpretationBand;
  /** جمع امتیاز خام پیش از اعمال نمره‌گذاری برعکس. */
  rawScore: number;
  reversedItemCount: number;
};

const VALID_SCORES = new Set(CESD_OPTIONS.map((option) => option.score));
const REVERSE_ITEMS = new Set(CESD_REVERSE_ITEMS);

/** نمره‌ی یک پرسش پس از اعمال جهت نمره‌گذاری. */
export function scoreCesd20Item(questionNumber: number, answer: number): number {
  if (!Number.isInteger(questionNumber) || questionNumber < 1 || questionNumber > CESD_TOTAL_QUESTIONS) {
    throw new Error(`شماره‌ی پرسش ${questionNumber} معتبر نیست.`);
  }

  if (!VALID_SCORES.has(answer as 0 | 1 | 2 | 3)) {
    throw new Error(`پاسخ پرسش ${questionNumber} معتبر نیست.`);
  }

  return REVERSE_ITEMS.has(questionNumber) ? 3 - answer : answer;
}

/** نمره‌ی کل CES-D را از ۲۰ پاسخ محاسبه می‌کند. */
export function scoreCesd20(answers: Cesd20Answers): Cesd20Result {
  let score = 0;
  let rawScore = 0;

  for (
    let questionNumber = 1;
    questionNumber <= CESD_TOTAL_QUESTIONS;
    questionNumber += 1
  ) {
    const value = answers[questionNumber];

    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`پاسخ پرسش ${questionNumber} ثبت نشده است.`);
    }

    if (!VALID_SCORES.has(value as 0 | 1 | 2 | 3)) {
      throw new Error(`پاسخ پرسش ${questionNumber} معتبر نیست.`);
    }

    rawScore += value;
    score += scoreCesd20Item(questionNumber, value);
  }

  const band = CESD_BANDS.find(
    (item) => score >= item.min && score <= item.max
  );

  if (!band) {
    throw new Error("بازه‌ی تفسیر برای امتیاز CES-D پیدا نشد.");
  }

  return {
    score,
    maxScore: CESD_MAX_SCORE,
    band,
    rawScore,
    reversedItemCount: CESD_REVERSE_ITEMS.length,
  };
}
