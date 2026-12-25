/*
  منطق نمره‌گذاری GAD-7 (۷ پرسش نمره‌دار، بازه‌ی ۰ تا ۲۱).

  جمع هفت پاسخ اول محاسبه می‌شود؛ پرسش ۸ (تأثیر عملکردی) اختیاری است و
  در نمره‌ی GAD-7 هیچ اثری ندارد. هیچ پرسشی نمره‌گذاری برعکس ندارد.
*/

import {
  GAD7_BANDS,
  GAD7_IMPACT_OPTIONS,
  GAD7_MAX_SCORE,
  GAD7_OPTIONS,
  GAD7_SCORED_QUESTIONS,
} from "@/data/psychology-tests/gad-7";
import type { InterpretationBand } from "@/data/psychology-tests/shared";

export type Gad7Answers = Record<number, number>;

export type Gad7ImpactResult = {
  score: number;
  label: string;
};

export type Gad7Result = {
  score: number;
  maxScore: number;
  band: InterpretationBand;
  /** پاسخ پرسش تکمیلی تأثیر عملکردی، در صورت پاسخ دادن. */
  impact?: Gad7ImpactResult;
};

const VALID_SCORES = new Set(GAD7_OPTIONS.map((option) => option.score));
const VALID_IMPACT_SCORES = new Set(
  GAD7_IMPACT_OPTIONS.map((option) => option.score)
);

/** نمره‌ی کل GAD-7 را از هفت پاسخ نمره‌دار محاسبه می‌کند. */
export function scoreGad7(answers: Gad7Answers): Gad7Result {
  let score = 0;

  for (
    let questionNumber = 1;
    questionNumber <= GAD7_SCORED_QUESTIONS;
    questionNumber += 1
  ) {
    const value = answers[questionNumber];

    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`پاسخ پرسش ${questionNumber} ثبت نشده است.`);
    }

    if (!VALID_SCORES.has(value as 0 | 1 | 2 | 3)) {
      throw new Error(`پاسخ پرسش ${questionNumber} معتبر نیست.`);
    }

    score += value;
  }

  const band = GAD7_BANDS.find(
    (item) => score >= item.min && score <= item.max
  );

  if (!band) {
    throw new Error("بازه‌ی تفسیر برای امتیاز GAD-7 پیدا نشد.");
  }

  const impactValue = answers[8];
  let impact: Gad7ImpactResult | undefined;

  if (impactValue !== undefined) {
    if (!VALID_IMPACT_SCORES.has(impactValue as 0 | 1 | 2 | 3)) {
      throw new Error("پاسخ پرسش تکمیلی تأثیر عملکردی معتبر نیست.");
    }

    const option = GAD7_IMPACT_OPTIONS.find(
      (item) => item.score === impactValue
    );

    if (option) {
      impact = { score: option.score, label: option.label };
    }
  }

  return {
    score,
    maxScore: GAD7_MAX_SCORE,
    band,
    impact,
  };
}
