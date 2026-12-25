import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import type { ScreeningTestContent } from "@/data/psychology-tests/shared";
import { faNumber } from "@/lib/calendar";
import PsychIcon from "./PsychIcon";

/**
 * تجربه‌ی معرفی آزمون‌های غربالگری تک‌مقیاسی (CES-D و GAD-7).
 * عنوان و توضیح در پنل مستقل زیر تصویر قرار دارند و روی تصویر نمی‌افتند.
 */
export default function ScreeningExperience({
  content,
  runner,
}: {
  content: ScreeningTestContent;
  runner: React.ReactNode;
}) {
  const slug = content.slug;
  const guideId = `${slug}-guide-title`;
  const testId = `${slug}-test`;
  const titleId = `${slug}-title`;

  // اگر تصویر قهرمان هنوز بارگذاری نشده باشد، از تصویر کارت استفاده می‌شود.
  const heroExists = existsSync(
    path.join(process.cwd(), "public", content.heroImage)
  );
  const heroSrc = heroExists ? content.heroImage : content.cardImage;

  return (
    <div className="nv-dass">
      <section className="nv-dass-hero" aria-labelledby={titleId}>
        <div className="nv-dass-hero__frame">
          <Image
            src={heroSrc}
            alt={content.heroImageAlt}
            fill
            priority
            sizes="(max-width: 767px) 100vw, (max-width: 1100px) 92vw, 1040px"
            className="nv-dass-hero__image"
          />

          <div className="nv-dass-hero__plaque">
            <span className="nv-dass-hero__plaqueIcon" aria-hidden="true">
              <PsychIcon name="clipboard" size={18} strokeWidth={1.7} />
            </span>
            <span className="nv-dass-hero__plaqueText">
              <span className="nv-dass-hero__plaqueLabel">آزمون روان‌شناسی</span>
              <span className="nv-dass-hero__plaqueTitle">{content.badge}</span>
            </span>
          </div>
        </div>

        <div className="nv-dass-hero__panel">
          <div className="nv-dass-hero__identity">
            <p className="nv-dass-hero__eyebrow">
              <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
              خودارزیابی · غربالگری
            </p>
            <span className="nv-dass-hero__chip">{content.badge}</span>
          </div>

          <h1 id={titleId} className="nv-dass-hero__title">
            {content.heroTitle}
          </h1>

          <p className="nv-dass-hero__lead">{content.heroDescription}</p>

          <ul className="nv-dass-hero__meta" aria-label="ویژگی‌های آزمون">
            <li>
              <ListChecks size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{content.questionLabel}</span>
            </li>
            <li>
              <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{content.timeLabel}</span>
            </li>
            <li>
              <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{content.timeReference}</span>
            </li>
            <li>
              <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>ابزار غربالگری</span>
            </li>
          </ul>

          <div className="nv-dass-hero__actions">
            <a href={`#${testId}`} className="nv-dass-btn nv-dass-btn--primary">
              شروع آزمون
              <ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <Link
              href="/psychology/tests"
              className="nv-dass-btn nv-dass-btn--ghost"
            >
              همه‌ی آزمون‌ها
            </Link>
          </div>
        </div>
      </section>

      <section
        className="nv-test-guide-section"
        aria-labelledby={guideId}
      >
        <header className="nv-dass-section__head">
          <p className="nv-dass-section__eyebrow">
            <PsychIcon name="book" size={14} strokeWidth={1.8} />
            راهنمای آزمون
          </p>
          <h2 id={guideId} className="nv-dass-section__title">
            {content.guideTitle}
          </h2>
        </header>

        <div className="nv-test-guide">
          {content.guide.map((card) => (
            <article key={card.title} className="nv-test-guide__card">
              <header className="nv-test-guide__head">
                <span className="nv-test-guide__icon" aria-hidden="true">
                  <PsychIcon name={card.icon} size={18} strokeWidth={1.8} />
                </span>
                <h3 className="nv-test-guide__title">{card.title}</h3>
              </header>
              <p className="nv-test-guide__text">{card.text}</p>
            </article>
          ))}
        </div>

        <div className="nv-dass-note">
          <ShieldCheck size={18} strokeWidth={1.8} aria-hidden="true" />
          <p>{content.disclaimer}</p>
        </div>
      </section>

      <section
        className="nv-dass-section"
        id={testId}
        aria-labelledby={`${testId}-title`}
      >
        <header className="nv-dass-section__head">
          <p className="nv-dass-section__eyebrow">
            <PsychIcon name="clipboard" size={14} strokeWidth={1.8} />
            {content.testSectionEyebrow}
          </p>
          <h2 id={`${testId}-title`} className="nv-dass-section__title">
            {content.testSectionTitle}
          </h2>
          <p className="nv-test-instructions">{content.instructions}</p>
          <p className="nv-dass-section__lead">{content.testSectionLead}</p>

          <div className="nv-dass-legend" aria-label="راهنمای گزینه‌های پاسخ">
            <span className="nv-dass-legend__title">راهنمای پاسخ‌ها</span>
            <ul className="nv-dass-legend__list">
              {content.options.map((option) => (
                <li key={option.score}>
                  <span className="nv-dass-legend__score" aria-hidden="true">
                    {faNumber(option.score)}
                  </span>
                  <span>{option.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {runner}
      </section>

      <div className="nv-dass-back">
        <Link href="/psychology/tests" className="nv-psyhero__back">
          <span aria-hidden="true">→</span>
          بازگشت به آزمون‌های روان‌شناسی
        </Link>
      </div>
    </div>
  );
}
