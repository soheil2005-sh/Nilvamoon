import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  DASS42_CONTENT,
  DASS42_DOMAINS,
  DASS42_OPTIONS,
  DASS42_TOTAL_QUESTIONS,
} from "@/data/psychology-tests/dass-42";
import { faNumber } from "@/lib/calendar";
import Dass42Test from "./Dass42Test";
import PsychIcon from "./PsychIcon";

const DOMAIN_QUESTION_COUNT = Math.floor(
  DASS42_TOTAL_QUESTIONS / DASS42_DOMAINS.length
);

export default function Dass42Experience() {
  return (
    <div className="nv-dass">
      <section className="nv-dass-hero" aria-labelledby="dass42-title">
        <div className="nv-dass-hero__frame">
          <Image
            src="/images/psychology/tests/dass-42-hero.webp"
            alt={DASS42_CONTENT.imageAlt}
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
              <span className="nv-dass-hero__plaqueTitle">DASS-42</span>
            </span>
          </div>
        </div>

        <div className="nv-dass-hero__panel">
          <div className="nv-dass-hero__identity">
            <p className="nv-dass-hero__eyebrow">
              <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
              خودارزیابی · غربالگری
            </p>
            <span className="nv-dass-hero__chip">
              DASS-42
            </span>
          </div>

          <h1 id="dass42-title" className="nv-dass-hero__title">
            تست افسردگی، اضطراب و استرس
          </h1>

          <p className="nv-dass-hero__lead">
            با آزمون ۴۲ سؤالی افسردگی، اضطراب و استرس DASS-42، وضعیت نشانه‌های روان‌شناختی خود را در هفت روز گذشته بررسی کنید و نتیجه هر سه حوزه را جداگانه مشاهده کنید.
          </p>

          <ul className="nv-dass-hero__meta" aria-label="ویژگی‌های آزمون">
            <li>
              <ListChecks size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>
                <strong>{faNumber(DASS42_TOTAL_QUESTIONS)}</strong> پرسش
              </span>
            </li>
            <li>
              <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>
                حدود <strong>{faNumber(DASS42_CONTENT.estimatedMinutes)}</strong>{" "}
                دقیقه
              </span>
            </li>
            <li>
              <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>هفت روز گذشته</span>
            </li>
            <li>
              <PsychIcon name="mind" size={15} strokeWidth={1.8} />
              <span>{faNumber(DASS42_DOMAINS.length)} حوزه‌ی جداگانه</span>
            </li>
          </ul>

          <div className="nv-dass-hero__actions">
            <a href="#dass42-test" className="nv-dass-btn nv-dass-btn--primary">
              شروع آزمون
              <ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <Link href="/psychology/tests" className="nv-dass-btn nv-dass-btn--ghost">
              همه‌ی آزمون‌ها
            </Link>
          </div>
        </div>
      </section>

      <section className="nv-dass-intro" aria-labelledby="dass42-intro-title">
        <header className="nv-dass-intro__head">
          <span className="nv-dass-intro__icon" aria-hidden="true">
            <PsychIcon name="book" size={18} strokeWidth={1.8} />
          </span>
          <h2 id="dass42-intro-title" className="nv-dass-intro__title">
            آزمون افسردگی، اضطراب و استرس چیست؟
          </h2>
        </header>

        <p className="nv-dass-intro__text">
          مقیاس افسردگی، اضطراب و استرس یا DASS-42 یک پرسش‌نامه خودگزارشی برای بررسی نشانه‌های مرتبط با افسردگی، اضطراب و استرس است. این آزمون شامل ۴۲ عبارت است که تجربه فرد را در طول هفت روز گذشته بررسی می‌کند. نتیجه آزمون برای هر سه حوزه به‌صورت جداگانه محاسبه می‌شود و می‌تواند به شناخت بهتر وضعیت هیجانی فرد کمک کند. نمره هر حوزه جداگانه از جمع پاسخ‌های همان حوزه به دست می‌آید و نمره‌ها در ۲ ضرب نمی‌شوند.
        </p>

        <div className="nv-dass-domains-preview" aria-label="حوزه‌های آزمون">
          {DASS42_DOMAINS.map((domain) => (
            <div
              key={domain.key}
              className={`nv-dass-domain-preview nv-dass-domain-preview--${domain.key}`}
            >
              <span
                className="nv-dass-domain-preview__icon"
                aria-hidden="true"
              >
                <PsychIcon name={domain.icon} size={17} strokeWidth={1.8} />
              </span>
              <span className="nv-dass-domain-preview__copy">
                <strong>{domain.title}</strong>
                <small>
                  {faNumber(DOMAIN_QUESTION_COUNT)} پرسش · نمره ۰ تا{" "}
                  {faNumber(42)}
                </small>
              </span>
            </div>
          ))}
        </div>

        <div className="nv-dass-note">
          <ShieldCheck size={18} strokeWidth={1.8} aria-hidden="true" />
          <p>{DASS42_CONTENT.disclaimer}</p>
        </div>
      </section>

      <section
        className="nv-dass-section"
        id="dass42-test"
        aria-labelledby="dass42-test-title"
      >
        <header className="nv-dass-section__head">
          <p className="nv-dass-section__eyebrow">
            <PsychIcon name="clipboard" size={14} strokeWidth={1.8} />
            پرسش‌نامه‌ی DASS-42
          </p>
          <h2 id="dass42-test-title" className="nv-dass-section__title">
            به تجربه‌ی هفت روز گذشته‌ات فکر کن
          </h2>
          <p className="nv-dass-section__lead">
            هر بار یک عبارت نمایش داده می‌شود. گزینه‌ای را انتخاب کن که بیشترین
            تطابق را با تجربه‌ی تو در هفت روز گذشته دارد. پس از انتخاب، پاسخ را
            با دکمه‌ی «ثبت پاسخ و ادامه» ثبت کن تا سؤال بعدی نمایش داده شود. در
            صورت نیاز می‌توانی به سؤال قبلی برگردی و پاسخت را تغییر بدهی.
          </p>

          <div className="nv-dass-legend" aria-label="راهنمای گزینه‌های پاسخ">
            <span className="nv-dass-legend__title">راهنمای پاسخ‌ها</span>
            <ul className="nv-dass-legend__list">
              {DASS42_OPTIONS.map((option) => (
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

        <Dass42Test />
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