import test from "node:test";
import assert from "node:assert/strict";

import { scoreCesd20, scoreCesd20Item } from "../src/lib/cesd20.ts";
import { scoreGad7 } from "../src/lib/gad7.ts";
import { scoreDass42 } from "../src/lib/dass42.ts";
import { CESD_REVERSE_ITEMS } from "../src/data/psychology-tests/cesd-20.ts";
import { DASS42_TOTAL_QUESTIONS } from "../src/data/psychology-tests/dass-42.ts";

function buildAnswers(total, value) {
  return Object.fromEntries(
    Array.from({ length: total }, (_, index) => [index + 1, value])
  );
}

function buildGad7AnswersWithScore(score) {
  const answers = {};
  let remaining = score;

  for (let number = 1; number <= 7; number += 1) {
    const value = Math.min(3, remaining);
    answers[number] = value;
    remaining -= value;
  }

  return answers;
}

const CESD_POSITIVE = [4, 8, 12, 16];

/* ------------------------------ CES-D ------------------------------ */

test("CES-D: all answers 0 gives 12 because four positive items reverse-score to 3", () => {
  const result = scoreCesd20(buildAnswers(20, 0));
  assert.equal(result.score, 12);
  assert.equal(result.maxScore, 60);
  assert.equal(result.band.label, "پایین‌تر از آستانه‌ی رایج غربالگری");
});

test("CES-D: all answers 3 gives 48 because four positive items reverse-score to 0", () => {
  const result = scoreCesd20(buildAnswers(20, 3));
  assert.equal(result.score, 48);
  assert.equal(result.band.label, "بالاتر از آستانه‌ی رایج غربالگری");
});

test("CES-D: positive items 0 and negative items 3 gives 60", () => {
  const answers = {};

  for (let number = 1; number <= 20; number += 1) {
    answers[number] = CESD_POSITIVE.includes(number) ? 0 : 3;
  }

  const result = scoreCesd20(answers);
  assert.equal(result.score, 60);
});

test("CES-D: positive items 3 and negative items 0 gives 0", () => {
  const answers = {};

  for (let number = 1; number <= 20; number += 1) {
    answers[number] = CESD_POSITIVE.includes(number) ? 3 : 0;
  }

  const result = scoreCesd20(answers);
  assert.equal(result.score, 0);
  assert.equal(result.band.label, "پایین‌تر از آستانه‌ی رایج غربالگری");
});

test("CES-D: only questions 4, 8, 12 and 16 are reverse-scored", () => {
  assert.deepEqual([...CESD_REVERSE_ITEMS], CESD_POSITIVE);

  for (let number = 1; number <= 20; number += 1) {
    const reversed = CESD_POSITIVE.includes(number);
    assert.equal(scoreCesd20Item(number, 0), reversed ? 3 : 0);
    assert.equal(scoreCesd20Item(number, 1), reversed ? 2 : 1);
    assert.equal(scoreCesd20Item(number, 2), reversed ? 1 : 2);
    assert.equal(scoreCesd20Item(number, 3), reversed ? 0 : 3);
  }
});

test("CES-D: 15/16 screening threshold boundary", () => {
  // Baseline with all answers 0 is 12. Each 3 on a negative item adds 3.
  const fifteen = { ...buildAnswers(20, 0), 1: 3 };
  const sixteen = { ...buildAnswers(20, 0), 1: 3, 2: 1 };

  const result15 = scoreCesd20(fifteen);
  const result16 = scoreCesd20(sixteen);

  assert.equal(result15.score, 15);
  assert.equal(result15.band.label, "پایین‌تر از آستانه‌ی رایج غربالگری");
  assert.equal(result16.score, 16);
  assert.equal(result16.band.label, "بالاتر از آستانه‌ی رایج غربالگری");
});

test("CES-D: missing or invalid answers are rejected", () => {
  const answers = buildAnswers(20, 0);
  delete answers[20];
  assert.throws(() => scoreCesd20(answers));

  const invalid = { ...buildAnswers(20, 0), 5: 4 };
  assert.throws(() => scoreCesd20(invalid));
});

/* ------------------------------ GAD-7 ------------------------------ */

test("GAD-7: all answers 0, 1, 2 and 3 give 0, 7, 14 and 21", () => {
  assert.equal(scoreGad7(buildAnswers(7, 0)).score, 0);
  assert.equal(scoreGad7(buildAnswers(7, 1)).score, 7);
  assert.equal(scoreGad7(buildAnswers(7, 2)).score, 14);
  assert.equal(scoreGad7(buildAnswers(7, 3)).score, 21);
});

test("GAD-7: score band boundaries 4/5, 9/10 and 14/15", () => {
  const cases = [
    [4, 0, "حداقل"],
    [5, 1, "خفیف"],
    [9, 1, "خفیف"],
    [10, 2, "متوسط"],
    [14, 2, "متوسط"],
    [15, 3, "شدید"],
  ];

  for (const [expectedScore, _value, expectedLabel] of cases) {
    const result = scoreGad7(buildGad7AnswersWithScore(expectedScore));
    assert.equal(result.score, expectedScore);
    assert.equal(result.band.label, expectedLabel);
  }
});

test("GAD-7: optional functional-impact question does not change the score", () => {
  const withoutImpact = buildAnswers(7, 2);
  const withImpact = { ...withoutImpact, 8: 3 };

  const base = scoreGad7(withoutImpact);
  const withAnswer = scoreGad7(withImpact);

  assert.equal(base.score, 14);
  assert.equal(withAnswer.score, 14);
  assert.equal(base.impact, undefined);
  assert.deepEqual(withAnswer.impact, {
    score: 3,
    label: "بسیار شدید دشوار کرده‌اند",
  });
});

test("GAD-7: missing scored answers are rejected", () => {
  const answers = buildAnswers(7, 0);
  delete answers[7];
  assert.throws(() => scoreGad7(answers));
});

/* ------------------------------ DASS-42 ----------------------------- */

test("DASS-42: scoring stays unchanged (all 1 gives 14 per domain)", () => {
  const result = scoreDass42(buildAnswers(DASS42_TOTAL_QUESTIONS, 1));

  assert.equal(result.length, 3);
  assert.deepEqual(
    result.map((domain) => [domain.key, domain.score, domain.band.label]),
    [
      ["depression", 14, "متوسط"],
      ["anxiety", 14, "متوسط"],
      ["stress", 14, "طبیعی"],
    ]
  );
});

test("DASS-42: all 0 gives 0 and all 3 gives 42 per domain", () => {
  const zero = scoreDass42(buildAnswers(DASS42_TOTAL_QUESTIONS, 0));
  const max = scoreDass42(buildAnswers(DASS42_TOTAL_QUESTIONS, 3));

  for (const domain of zero) {
    assert.equal(domain.score, 0);
    assert.equal(domain.maxScore, 42);
  }

  for (const domain of max) {
    assert.equal(domain.score, 42);
    assert.equal(domain.maxScore, 42);
  }
});

test("DASS-42: missing answers are rejected", () => {
  const answers = buildAnswers(DASS42_TOTAL_QUESTIONS, 0);
  delete answers[42];
  assert.throws(() => scoreDass42(answers));
});
