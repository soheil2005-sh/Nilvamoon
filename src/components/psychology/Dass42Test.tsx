"use client";

import Link from "next/link";
import {
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  DASS42_CONTENT,
  DASS42_OPTIONS,
  DASS42_QUESTIONS,
  DASS42_TOTAL_QUESTIONS,
} from "@/data/psychology-tests/dass-42";
import { faNumber } from "@/lib/calendar";
import { scoreDass42 } from "@/lib/dass42";
import PsychIcon from "./PsychIcon";
import QuestionnaireRunner from "./QuestionnaireRunner";

const READING_LINKS = [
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
    label: "خودشناسی",
    description: "پرسش‌هایی برای فهم بهتر ارزش‌ها و نیازهای خود.",
    href: "/psychology/khodshenasi",
  },
] as const;

export default function Dass42Test() {
  return (
    <QuestionnaireRunner
      testKey="dass42"
      questions={DASS42_QUESTIONS.map((question) => ({
        number: question.number,
        text: question.text,
      }))}
      options={DASS42_OPTIONS.map((option) => ({
        score: option.score,
        label: option.label,
      }))}
      score={scoreDass42}
      incompleteMessage="برای محاسبه‌ی نتیجه، باید به همه‌ی ۴۲ سؤال پاسخ داده باشی."
      scoreErrorMessage="محاسبه‌ی نتیجه کامل نشد. لطفاً پاسخ‌ها را یک بار دیگر ثبت کن."
      renderResult={({ result, restart }) => (
        <section className="nv-dass-result" aria-live="polite">
          <header className="nv-dass-result__head">
            <p className="nv-dass-result__kicker">
              <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
              نتیجه‌ی آزمون DASS-42
            </p>
            <h3 className="nv-dass-result__title">نتیجه‌ی سه حوزه‌ی آزمون</h3>
            <p className="nv-dass-result__lead">
              هر حوزه جداگانه محاسبه شده است. دامنه‌ی نمره‌ی هر حوزه ۰ تا ۴۲
              است و نمره‌های سه حوزه با هم جمع نمی‌شوند.
            </p>
          </header>

          <div className="nv-dass-domains">
            {result.map((domain) => {
              const ratioPercent = Math.round(
                (domain.score / domain.maxScore) * 100
              );

              return (
                <article
                  key={domain.key}
                  className={`nv-dass-domain nv-dass-domain--${domain.key}`}
                >
                  <header className="nv-dass-domain__head">
                    <span className="nv-dass-domain__icon" aria-hidden="true">
                      <PsychIcon name={domain.icon} size={19} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h4 className="nv-dass-domain__title">{domain.title}</h4>
                      <p className="nv-dass-domain__desc">
                        {domain.description}
                      </p>
                    </div>
                  </header>

                  <div className="nv-dass-domain__score-row">
                    <p className="nv-dass-domain__score">
                      <strong>{faNumber(domain.score)}</strong>
                      <span>از {faNumber(domain.maxScore)}</span>
                    </p>
                    <span className="nv-dass-domain__badge">
                      {domain.band.label}
                    </span>
                  </div>

                  <div
                    className="nv-dass-domain__bar"
                    role="progressbar"
                    aria-label={`نمودار نمره‌ی ${domain.title} نسبت به حداکثر ${faNumber(domain.maxScore)}`}
                    aria-valuemin={0}
                    aria-valuemax={domain.maxScore}
                    aria-valuenow={domain.score}
                  >
                    <span style={{ width: `${ratioPercent}%` }} />
                  </div>

                  <p className="nv-dass-domain__range">
                    بازه‌ی «{domain.band.label}»: {faNumber(domain.band.min)} تا{" "}
                    {faNumber(domain.band.max)}
                  </p>

                  <p className="nv-dass-domain__text">
                    {domain.band.interpretation}
                  </p>
                </article>
              );
            })}
          </div>

          <section
            className="nv-dass-report"
            aria-labelledby="dass42-overall-title"
          >
            <header className="nv-dass-report__head">
              <h4 id="dass42-overall-title" className="nv-dass-report__title">
                برداشت کلی از نتیجه‌ی آزمون
              </h4>
              <p className="nv-dass-report__intro">
                این نتیجه بر اساس پاسخ‌های تو درباره‌ی تجربه‌های هفت روز گذشته
                محاسبه شده است. هر سه حوزه‌ی افسردگی، اضطراب و استرس جداگانه
                بررسی می‌شوند؛ بنابراین ممکن است سطح هر حوزه با دو حوزه‌ی دیگر
                متفاوت باشد. این امتیازها برای شناخت بهتر وضعیت فعلی تو هستند
                و به‌تنهایی تشخیص پزشکی یا روان‌شناختی محسوب نمی‌شوند.
              </p>
            </header>

            <div className="nv-dass-report__grid">
              {result.map((domain) => (
                <article
                  key={domain.key}
                  className={`nv-dass-report__item nv-dass-domain--${domain.key}`}
                >
                  <header className="nv-dass-report__item-head">
                    <span className="nv-dass-domain__icon" aria-hidden="true">
                      <PsychIcon name={domain.icon} size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h5 className="nv-dass-report__item-title">
                        {domain.title}
                      </h5>
                      <span className="nv-dass-report__item-band">
                        {domain.band.label} · {faNumber(domain.score)} از{" "}
                        {faNumber(domain.maxScore)}
                      </span>
                    </div>
                  </header>
                  <p className="nv-dass-report__text">{domain.band.overview}</p>
                </article>
              ))}
            </div>
          </section>

          <section
            className="nv-dass-next"
            aria-labelledby="dass42-next-title"
          >
            <header className="nv-dass-report__head">
              <h4 id="dass42-next-title" className="nv-dass-report__title">
                چه کارهایی می‌توانی انجام بدهی؟
              </h4>
              <p className="nv-dass-report__intro">
                این پیشنهادها عمومی هستند و برای مراقبت از خود در روزهای
                پرفشار نوشته شده‌اند؛ جای درمان تخصصی را نمی‌گیرند.
              </p>
            </header>

            <div className="nv-dass-next__grid">
              {result.map((domain) => (
                <article
                  key={domain.key}
                  className={`nv-dass-next__item nv-dass-domain--${domain.key}`}
                >
                  <h5 className="nv-dass-next__title">{domain.title}</h5>
                  <ul className="nv-dass-next__list">
                    {domain.nextSteps.map((stepText) => (
                      <li key={stepText}>{stepText}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <nav className="nv-dass-reading" aria-label="مطالعه‌ی بیشتر">
            <h4 className="nv-dass-report__title">مطالعه‌ی بیشتر</h4>
            <div className="nv-dass-reading__grid">
              {READING_LINKS.map((item) => (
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
            <p>{DASS42_CONTENT.disclaimer}</p>
          </div>

          <div className="nv-dass-actions nv-dass-actions--end">
            <button
              type="button"
              className="nv-dass-btn nv-dass-btn--primary"
              onClick={restart}
            >
              <RotateCcw size={16} strokeWidth={1.8} aria-hidden="true" />
              شروع دوباره
            </button>
          </div>
        </section>
      )}
    />
  );
}
