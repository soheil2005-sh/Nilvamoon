import Link from "next/link";
import { RotateCcw, ShieldCheck, Sparkles } from "lucide-react";

import type {
  InterpretationBand,
  ScreeningTestContent,
} from "@/data/psychology-tests/shared";
import { faNumber } from "@/lib/calendar";
import PsychIcon from "./PsychIcon";

/**
 * گزارش نتیجه‌ی آزمون‌های غربالگری تک‌مقیاسی (CES-D و GAD-7).
 * امتیاز واقعی، بازه‌های تفسیر، برداشت کلی، گام‌های پیشنهادی و مطالعه‌ی
 * بیشتر را در یک ساختار منظم نشان می‌دهد.
 */
export default function ScreeningResult({
  content,
  score,
  band,
  impact,
  onRestart,
}: {
  content: ScreeningTestContent;
  score: number;
  band: InterpretationBand;
  impact?: { label: string } | null;
  onRestart: () => void;
}) {
  const slug = content.slug;
  const maxScore = content.maxScore;
  const percent = Math.max(0, Math.min(100, (score / maxScore) * 100));
  const threshold = content.threshold;
  const thresholdPercent =
    threshold !== undefined ? (threshold / maxScore) * 100 : null;
  const impactQuestion = content.questions.find(
    (question) => question.group === "supplementary"
  );
  const domainIcon = content.resultTone === "depression" ? "cloud" : "wave";

  return (
    <section
      className={`nv-dass-result nv-dass-domain--${content.resultTone}`}
      aria-live="polite"
    >
      <header className="nv-dass-result__head">
        <p className="nv-dass-result__kicker">
          <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
          {content.resultKicker}
        </p>
        <h3 className="nv-dass-result__title">{content.resultTitle}</h3>
      </header>

      <div className="nv-screening-score">
        <div className="nv-screening-score__top">
          <p className="nv-screening-score__value">
            <strong>{faNumber(score)}</strong>
            <span>از {faNumber(maxScore)}</span>
          </p>
          <span className="nv-screening-score__badge">{band.label}</span>
        </div>

        <div className="nv-screening-bar">
          <div
            className="nv-screening-score__bar"
            role="progressbar"
            aria-label={`امتیاز آزمون از حداکثر ${faNumber(maxScore)}`}
            aria-valuemin={0}
            aria-valuemax={maxScore}
            aria-valuenow={score}
          >
            <span style={{ width: `${percent}%` }} />
          </div>

          {thresholdPercent !== null && (
            <span
              className="nv-screening-score__marker"
              style={{ insetInlineStart: `${thresholdPercent}%` }}
              aria-hidden="true"
            />
          )}
        </div>

        {threshold !== undefined && (
          <p className="nv-screening-score__threshold">
            آستانه‌ی رایج غربالگری: {faNumber(threshold)} از{" "}
            {faNumber(maxScore)}
          </p>
        )}

        <ul className="nv-screening-ranges" aria-label="بازه‌های امتیاز">
          {content.bands.map((item) => {
            const active = item.min === band.min && item.max === band.max;

            return (
              <li
                key={item.label}
                className={`nv-screening-ranges__item${
                  active ? " is-active" : ""
                }`}
              >
                <span className="nv-screening-ranges__label">
                  {item.label}
                </span>
                <span className="nv-screening-ranges__range">
                  {faNumber(item.min)} تا {faNumber(item.max)}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="nv-screening-score__note">{content.thresholdNote}</p>
      </div>

      <section
        className="nv-dass-report"
        aria-labelledby={`${slug}-overall-title`}
      >
        <header className="nv-dass-report__head">
          <h4 id={`${slug}-overall-title`} className="nv-dass-report__title">
            برداشت کلی از نتیجه‌ی آزمون
          </h4>
          <p className="nv-dass-report__intro">{content.overallIntro}</p>
        </header>

        <article className="nv-dass-report__item">
          <header className="nv-dass-report__item-head">
            <span className="nv-dass-domain__icon" aria-hidden="true">
              <PsychIcon name={domainIcon} size={18} strokeWidth={1.8} />
            </span>
            <div>
              <h5 className="nv-dass-report__item-title">{band.label}</h5>
              <span className="nv-dass-report__item-band">
                {faNumber(score)} از {faNumber(maxScore)}
              </span>
            </div>
          </header>
          <p className="nv-dass-report__text">{band.interpretation}</p>
        </article>

        {impact && impactQuestion && (
          <article className="nv-screening-impact">
            <h5 className="nv-dass-report__item-title">
              تأثیر بر کارهای روزمره
            </h5>
            <p className="nv-dass-report__text">{impactQuestion.text}</p>
            <p className="nv-screening-impact__answer">
              پاسخ تو: <strong>{impact.label}</strong>
            </p>
            <p className="nv-screening-impact__note">
              این پاسخ در نمره‌ی GAD-7 محاسبه نمی‌شود.
            </p>
          </article>
        )}
      </section>

      <section
        className="nv-dass-next"
        aria-labelledby={`${slug}-next-title`}
      >
        <header className="nv-dass-report__head">
          <h4 id={`${slug}-next-title`} className="nv-dass-report__title">
            چه کارهایی می‌توانی انجام بدهی؟
          </h4>
          <p className="nv-dass-report__intro">
            این پیشنهادها عمومی هستند و جای درمان تخصصی را نمی‌گیرند؛
            می‌توانند نقطه‌ی شروعی برای مراقبت از خودت باشند.
          </p>
        </header>

        <div className="nv-dass-next__grid">
          <article className="nv-dass-next__item">
            <ul className="nv-dass-next__list">
              {content.nextSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <nav className="nv-dass-reading" aria-label="مطالعه‌ی بیشتر">
        <h4 className="nv-dass-report__title">مطالعه‌ی بیشتر</h4>
        <div className="nv-dass-reading__grid">
          {content.reading.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nv-dass-reading__card nv-dass-domain--${item.key}`}
            >
              <span className="nv-dass-reading__label">{item.label}</span>
              <span className="nv-dass-reading__desc">
                {item.description}
              </span>
              <span className="nv-dass-reading__arrow" aria-hidden="true">
                ←
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="nv-dass-result__note">
        <ShieldCheck size={18} strokeWidth={1.8} aria-hidden="true" />
        <p>{content.disclaimer}</p>
      </div>

      <p className="nv-screening-crisis">{content.urgentNote}</p>

      <div className="nv-dass-actions nv-dass-actions--end">
        <button
          type="button"
          className="nv-dass-btn nv-dass-btn--primary"
          onClick={onRestart}
        >
          <RotateCcw size={16} strokeWidth={1.8} aria-hidden="true" />
          شروع دوباره
        </button>
      </div>
    </section>
  );
}
