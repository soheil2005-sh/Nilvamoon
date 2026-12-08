"use client";

import { useMemo, useState } from "react";

import type { PsychologyTest } from "@/data/psychology";

/**
 * اجراکننده‌ی عمومی آزمون‌های روان‌شناسی.
 * پرسش‌ها، گزینه‌ها، نمره‌ها و بازه‌های تفسیر همه از داده می‌آیند؛
 * هیچ نمره‌گذاری‌ای در کد نوشته نشده است. تا زمانی که آزمون معتبری در
 * data/psychology.ts ثبت نشود، این کامپوننت در هیچ صفحه‌ای رندر نمی‌شود.
 */
export default function PsychTestRunner({ test }: { test: PsychologyTest }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answered = Object.keys(answers).length;
  const total = test.questions.length;
  const complete = answered === total;

  const score = useMemo(
    () =>
      test.questions.reduce((sum, question) => sum + (answers[question.id] ?? 0), 0),
    [answers, test.questions]
  );

  const band = test.bands.find((item) => score >= item.min && score <= item.max);

  if (submitted) {
    return (
      <section className="nv-test-result" aria-live="polite">
        <p className="nv-test-result__kicker">نتیجه‌ی پاسخ‌های تو</p>
        <h2 className="nv-test-result__title">{band?.label ?? "نتیجه"}</h2>
        <p className="nv-test-result__score">
          امتیاز: {score.toLocaleString("fa-IR")} از{" "}
          {test.questions
            .reduce(
              (sum, question) =>
                sum + Math.max(...question.options.map((option) => option.score)),
              0
            )
            .toLocaleString("fa-IR")}
        </p>
        <p className="nv-test-result__text">
          {band?.interpretation ?? "برای این امتیاز تفسیری ثبت نشده است."}
        </p>

        <p className="nv-test-result__note">{test.disclaimer}</p>

        <div className="nv-test-result__actions">
          <button
            type="button"
            className="nv-button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
          >
            پاسخ دادن دوباره
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="nv-test">
      <div className="nv-test__meta">
        <span>{test.instrument}</span>
        <span>
          {answered.toLocaleString("fa-IR")} از {total.toLocaleString("fa-IR")} پرسش
        </span>
      </div>

      <div className="nv-test__progress" aria-hidden="true">
        <span style={{ width: `${total ? (answered / total) * 100 : 0}%` }} />
      </div>

      <ol className="nv-test__questions">
        {test.questions.map((question, index) => (
          <li key={question.id} className="nv-test__question">
            <p className="nv-test__text">
              <span aria-hidden="true">{index + 1}.</span> {question.text}
            </p>

            <div className="nv-test__options">
              {question.options.map((option) => (
                <label
                  key={option.label}
                  className={`nv-test__option${
                    answers[question.id] === option.score ? " is-checked" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option.score}
                    checked={answers[question.id] === option.score}
                    onChange={() =>
                      setAnswers((previous) => ({
                        ...previous,
                        [question.id]: option.score,
                      }))
                    }
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <div className="nv-test__submit">
        <button
          type="button"
          className="nv-button nv-button--primary"
          disabled={!complete}
          onClick={() => setSubmitted(true)}
        >
          {complete ? "دیدن نتیجه" : "برای دیدن نتیجه، به همه‌ی پرسش‌ها پاسخ بده"}
        </button>
        <p className="nv-test__note">{test.disclaimer}</p>
      </div>
    </div>
  );
}
