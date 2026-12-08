"use client";

import { useState } from "react";

import { buildDaily } from "@/data/fortunes/daily";
import type { DailyFortune } from "@/data/fortunes/daily";
import { persianDate, todayKey } from "@/lib/fortune";
import { getVisitorId } from "@/lib/visitor";

const ROWS: { key: keyof DailyFortune; label: string; hint: string }[] = [
  { key: "love", label: "عشق", hint: "روابط و احساسات امروز" },
  { key: "work", label: "کار", hint: "تمرکز و فرصت‌های کاری" },
  { key: "money", label: "مالی", hint: "درآمد و خرج امروز" },
];

export default function DailyReading() {
  const [fortune, setFortune] = useState<DailyFortune | null>(null);

  function draw() {
    const dayKey = todayKey();
    const visitor = getVisitorId();

    // seed = شناسهٔ ناشناس + تاریخ تهران؛ برای هر بازدیدکننده یگانه و در طول روز ثابت.
    setFortune(buildDaily(persianDate(), `${visitor}:${dayKey}`));
  }

  if (!fortune) {
    return (
      <section
        id="daily-fortune"
        className="fe fe-daily scroll-mt-24"
        data-variant="daily"
        aria-label="فال روزانه نیلوا‌مون"
      >
        <div className="fe-panel">
          <div className="fe-panel__head">
            <span className="fe-kicker">فال امروز، مخصوص تو</span>
            <h2 className="fe-title">فال امروزت را بگیر</h2>
            <p className="fe-lead">
              پیام امروز برای هر بازدیدکننده جداگانه انتخاب می‌شود؛ نه یک متن
              تکراری برای همه. کافی است یک بار دکمه را بزنی.
            </p>
          </div>

          <div className="fe-body fe-daily__gate">
            <div className="fe-daily__seal" aria-hidden="true">
              <span className="fe-daily__ring" />
              <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <circle cx="20" cy="20" r="7" />
                <path d="M20 5v4M20 31v4M5 20h4M31 20h4M9.5 9.5l2.8 2.8M27.7 27.7l2.8 2.8M30.5 9.5l-2.8 2.8M12.3 27.7l-2.8 2.8" />
              </svg>
            </div>

            <button type="button" onClick={draw} className="fe-btn fe-btn--primary">
              <span aria-hidden="true">✦</span>
              دریافت فال امروز من
            </button>

            <p className="fe-note">
              فال تو بر اساس یک شناسهٔ ناشناس در همین مرورگر و تاریخ امروز تهران
              انتخاب می‌شود؛ بعد از این، تا آخر امشب همان پیام را می‌بینی و فردا
              تازه می‌شود.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="daily-fortune"
      className="fe fe-daily scroll-mt-24"
      data-variant="daily"
      aria-label="فال روزانه نیلوا‌مون"
      aria-live="polite"
    >
      <div className="fe-panel fe-rise">
        <div className="fe-panel__head">
          <span className="fe-kicker">{fortune.dateLabel}</span>
          <h2 className="fe-title">فال روزانه‌ی تو</h2>
          <p
            style={{
              color: "var(--fe-ink)",
              fontSize: "0.9rem",
              lineHeight: 2.2,
              maxWidth: "34rem",
              margin: "0.5rem auto 0",
            }}
          >
            {fortune.general}
          </p>
        </div>

        <div className="fe-body">
          <div className="fe-spread-grid" data-count={3}>
            {ROWS.map((row, index) => (
              <article
                key={row.key}
                className="fe-result"
                style={{
                  animation: "fe-rise 0.5s cubic-bezier(0.22,1,0.36,1) both",
                  animationDelay: `${index * 110}ms`,
                }}
              >
                <span className="fe-result__pos">{row.label}</span>
                <h3
                  className="fe-result__name"
                  style={{ fontSize: "0.78rem", color: "var(--fe-muted)", fontWeight: 500 }}
                >
                  {row.hint}
                </h3>
                <p className="fe-result__text">{fortune[row.key]}</p>
              </article>
            ))}
          </div>

          <div className="fe-chips" style={{ justifyContent: "center" }}>
            <span className="fe-chip">
              <span className="fe-chip__label">رنگ شانس</span>
              {fortune.color}
            </span>
            <span className="fe-chip">
              <span className="fe-chip__label">عدد شانس</span>
              {fortune.number}
            </span>
            <span className="fe-chip">
              <span className="fe-chip__label">ساعت طلایی</span>
              {fortune.goldenHour}
            </span>
          </div>

          <div className="fe-summary" style={{ marginTop: "1.1rem" }}>
            <div className="fe-summary__item">
              <span className="fe-summary__label">توصیهٔ امروز</span>
              <p className="fe-summary__text">{fortune.advice}</p>
            </div>
          </div>

          <p className="fe-note">
            فال امروز تو تا آخر امشب همین است؛ فردا دوباره سر بزن تا پیام تازه‌ات
            باز شود.
          </p>
        </div>
      </div>
    </section>
  );
}
