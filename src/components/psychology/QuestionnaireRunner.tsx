"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import type {
  ScreeningQuestion,
  TestOption,
} from "@/data/psychology-tests/shared";
import { faNumber } from "@/lib/calendar";

type Answers = Record<number, number>;

const AUTO_ADVANCE_DELAY = 280;

export type QuestionnaireRunnerProps<TResult> = {
  /** پیشوند نام گروه رادیویی تا رادیوهای هر آزمون با هم تداخل نکنند. */
  testKey: string;
  questions: readonly ScreeningQuestion[];
  options: readonly TestOption[];
  score: (answers: Answers) => TResult;
  renderResult: (args: {
    result: TResult;
    answers: Answers;
    restart: () => void;
  }) => ReactNode;
  incompleteMessage: string;
  scoreErrorMessage: string;
};

/**
 * اجراکننده‌ی مشترک پرسش‌نامه‌های روان‌شناسی.
 *
 * با انتخاب گزینه در سؤال‌های میانی، پاسخ ذخیره می‌شود و پس از مکثی کوتاه
 * به‌صورت خودکار به سؤال بعد می‌رود. در سؤال پایانی نتیجه خودکار محاسبه
 * نمی‌شود و کاربر با دکمه‌ی «ثبت آزمون و مشاهده نتیجه» آزمون را ثبت می‌کند.
 * پاسخ‌های قبلی ذخیره می‌شوند و با برگشت به سؤال قبل قابل ویرایش‌اند. پرسش
 * تکمیلی اختیاری (اگر باشد) در نمره‌گذاری شرکت نمی‌کند و می‌توان بدون پاسخ
 * از آن گذشت.
 */
/** نمایش نتیجه در یک جزء جدا تا ارجاع‌های داخلی در مسیر رندر خوانده نشوند. */
function ResultView<TResult>({
  renderResult,
  result,
  answers,
  restart,
}: {
  renderResult: QuestionnaireRunnerProps<TResult>["renderResult"];
  result: TResult;
  answers: Answers;
  restart: () => void;
}) {
  return <>{renderResult({ result, answers, restart })}</>;
}

export default function QuestionnaireRunner<TResult>({
  testKey,
  questions,
  options,
  score,
  renderResult,
  incompleteMessage,
  scoreErrorMessage,
}: QuestionnaireRunnerProps<TResult>) {
  const [answers, setAnswers] = useState<Answers>({});
  const [selected, setSelected] = useState<number | undefined>(undefined);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<TResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runnerRef = useRef<HTMLDivElement>(null);
  const hasMounted = useRef(false);
  const lastAdvanceRef = useRef(0);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingStepRef = useRef<number | null>(null);
  // منبع تازه‌ی پاسخ‌ها برای جلوگیری از خواندن state کهنه در تایمر.
  const answersRef = useRef<Answers>({});
  const stepRef = useRef(0);

  const total = questions.length;
  const currentQuestion = step < total ? questions[step] : null;
  const currentOptions = currentQuestion?.options ?? options;
  const isLast = step === total - 1;
  const isSupplementary = currentQuestion?.group === "supplementary";
  const showScore =
    !isSupplementary && currentQuestion?.showScoreBadge !== false;

  const scoredTotal = questions.filter(
    (question) => question.group !== "supplementary"
  ).length;

  const confirmedCount = questions.filter(
    (question) => answers[question.number] !== undefined
  ).length;

  const clearPendingAdvance = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    pendingStepRef.current = null;
  }, []);

  useEffect(() => clearPendingAdvance, [clearPendingAdvance]);

  // با تغییر سؤال، تایمر معلق لغو می‌شود و قفل کوتاه دکمه‌ی ثبت پایانی
  // آزاد می‌شود.
  useEffect(() => {
    stepRef.current = step;
    lastAdvanceRef.current = 0;
    clearPendingAdvance();
  }, [step, clearPendingAdvance]);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const node = runnerRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    node.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [step, result]);

  function saveAnswer(questionNumber: number, value: number): Answers {
    const nextAnswers = { ...answersRef.current, [questionNumber]: value };
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);
    return nextAnswers;
  }

  function advance(nextAnswers: Answers) {
    const requiredMissing = questions.some(
      (question) =>
        !question.optional &&
        question.group !== "supplementary" &&
        nextAnswers[question.number] === undefined
    );

    if (isLast) {
      if (requiredMissing) {
        lastAdvanceRef.current = 0;
        setError(incompleteMessage);
        return;
      }

      try {
        const nextResult = score(nextAnswers);
        setAnswers(nextAnswers);
        setResult(nextResult);
        setError(null);
      } catch {
        lastAdvanceRef.current = 0;
        setError(scoreErrorMessage);
      }
      return;
    }

    const nextStep = step + 1;
    setAnswers(nextAnswers);
    setStep(nextStep);
    setSelected(nextAnswers[questions[nextStep].number]);
    setError(null);
  }

  function choose(value: number) {
    if (!currentQuestion || result !== null) return;

    const questionNumber = currentQuestion.number;
    saveAnswer(questionNumber, value);
    setSelected(value);
    setError(null);

    // در سؤال پایانی نتیجه خودکار نمایش داده نمی‌شود؛ کاربر باید دکمه‌ی
    // «ثبت آزمون و مشاهده نتیجه» را بزند.
    if (isLast) {
      clearPendingAdvance();
      return;
    }

    // هر انتخاب تایمر قبلی را جایگزین می‌کند تا کلیک‌های سریع باعث پرش
    // از سؤال یا ثبت چندباره نشوند.
    clearPendingAdvance();
    const stepAtSchedule = step;
    pendingStepRef.current = stepAtSchedule;
    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      if (pendingStepRef.current !== stepAtSchedule) return;
      pendingStepRef.current = null;
      if (stepRef.current !== stepAtSchedule) return;
      if (result !== null) return;
      advance(answersRef.current);
    }, AUTO_ADVANCE_DELAY);
  }

  function confirm(now: number) {
    if (!currentQuestion || result !== null) return;

    // جلوگیری از ثبت دوباره با کلیک‌های سریع (زمان از خود رویداد کلیک می‌آید).
    if (now - lastAdvanceRef.current < 350) return;
    lastAdvanceRef.current = now;

    clearPendingAdvance();

    if (selected === undefined) {
      lastAdvanceRef.current = 0;
      setError("لطفاً ابتدا یکی از گزینه‌ها را انتخاب کن.");
      return;
    }

    advance({
      ...answersRef.current,
      [currentQuestion.number]: selected,
    });
  }

  function skipOptional(now: number) {
    if (!currentQuestion?.optional || result !== null) return;

    if (now - lastAdvanceRef.current < 350) return;
    lastAdvanceRef.current = now;

    clearPendingAdvance();
    advance(answersRef.current);
  }

  function goBack() {
    if (step === 0 || result !== null) return;
    clearPendingAdvance();
    lastAdvanceRef.current = 0;
    setError(null);
    const previousStep = step - 1;
    setStep(previousStep);
    setSelected(answersRef.current[questions[previousStep].number]);
  }

  function restart() {
    clearPendingAdvance();
    lastAdvanceRef.current = 0;
    answersRef.current = {};
    setAnswers({});
    setSelected(undefined);
    setStep(0);
    setResult(null);
    setError(null);
  }

  return (
    <div className="nv-dass-runner" ref={runnerRef}>
      {result !== null ? (
        <ResultView
          renderResult={renderResult}
          result={result}
          answers={answers}
          restart={restart}
        />
      ) : currentQuestion ? (
        <div className="nv-dass-stage">
          <div className="nv-dass-stage__top">
            <p className="nv-dass-stage__count">
              {isSupplementary
                ? "سؤال تکمیلی"
                : `سؤال ${faNumber(currentQuestion.number)} از ${faNumber(scoredTotal)}`}
            </p>
            <span className="nv-dass-stage__answered">
              {faNumber(confirmedCount)} پاسخ ثبت‌شده
            </span>
          </div>

          <div
            className="nv-dass-progress"
            role="progressbar"
            aria-label="پیشرفت آزمون"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={step + 1}
          >
            <span style={{ width: `${((step + 1) / total) * 100}%` }} />
          </div>

          <fieldset
            className={`nv-dass-question${
              isSupplementary ? " nv-dass-question--supplementary" : ""
            }`}
          >
            <legend className="nv-dass-question__legend">
              <span className="nv-dass-question__num" aria-hidden="true">
                {faNumber(currentQuestion.number)}
              </span>
              <span className="nv-dass-question__text">
                {currentQuestion.text}
              </span>
            </legend>

            {currentQuestion.note && (
              <p className="nv-dass-question__note">{currentQuestion.note}</p>
            )}

            <div
              className="nv-dass-options"
              role="radiogroup"
              aria-label={`گزینه‌های پرسش ${faNumber(currentQuestion.number)}`}
            >
              {currentOptions.map((option) => {
                const checked = selected === option.score;

                return (
                  <label
                    key={option.score}
                    className={`nv-dass-option${checked ? " is-selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`${testKey}-question-${currentQuestion.number}`}
                      value={option.score}
                      checked={checked}
                      onChange={() => choose(option.score)}
                    />
                    <span className="nv-dass-option__mark" aria-hidden="true">
                      {checked && <Check size={13} strokeWidth={2.6} />}
                    </span>
                    {showScore && (
                      <span className="nv-dass-option__score" aria-hidden="true">
                        {faNumber(option.score)}
                      </span>
                    )}
                    <span className="nv-dass-option__label">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {error && (
            <p className="nv-dass-error" role="alert">
              {error}
            </p>
          )}

          <div className="nv-dass-actions">
            <button
              type="button"
              className="nv-dass-btn nv-dass-btn--ghost"
              onClick={goBack}
              disabled={step === 0}
            >
              <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
              قبلی
            </button>

            {currentQuestion.optional && (
              <button
                type="button"
                className="nv-dass-btn nv-dass-btn--ghost"
                onClick={(event) => skipOptional(event.timeStamp)}
              >
                ادامه بدون پاسخ
              </button>
            )}

            {isLast && (
              <button
                type="button"
                className="nv-dass-btn nv-dass-btn--primary"
                onClick={(event) => confirm(event.timeStamp)}
                disabled={selected === undefined}
              >
                ثبت آزمون و مشاهده نتیجه
                <ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
