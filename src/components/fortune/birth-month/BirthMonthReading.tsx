"use client";

import { useState } from "react";

import {
  BIRTH_MONTH_NAMES,
  BIRTH_PROFILES,
  BIRTH_ZODIAC,
  buildBirthDaily,
} from "@/data/fortunes/birth-month";
import { persianDate, todayKey, toFa } from "@/lib/fortune";

export default function BirthMonthReading() {
  const [month, setMonth] = useState<number | null>(null);

  // فقط بعد از انتخاب ماه محاسبه می‌شود؛ پس در سرور اجرا نمی‌شود.
  const daily = month !== null ? buildBirthDaily(month, persianDate(), todayKey()) : null;
  const profile = month !== null ? BIRTH_PROFILES[month] : null;

  return (
    <section
      id="birth-fortune"
      className="fe scroll-mt-24"
      data-variant="birth"
      aria-label="فال ماه تولد"
    >
      <div className="fe-panel">
        <div className="fe-panel__head">
          <span className="fe-kicker">ماه تولد شمسی</span>
          <h2 className="fe-title">ماه تولدت را انتخاب کن</h2>
          <p className="fe-lead">
            هر ماه عنصر، سیاره و ویژگی‌های خودش را دارد. ماه تولدت را برگزین تا
            توصیف شخصیت، سنگ، رنگ و فال امروز آن ماه را ببینی.
          </p>
        </div>

        <div className="fe-body">
          <div className="fe-tiles" role="group" aria-label="ماه‌های سال">
            {BIRTH_MONTH_NAMES.map((name, index) => {
              const value = index + 1;
              const isActive = month === value;

              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setMonth(value)}
                  aria-pressed={isActive}
                  className={`fe-tile${isActive ? " is-active" : ""}`}
                >
                  <span className="fe-tile__zodiac" aria-hidden="true">
                    ✦
                  </span>
                  <span className="fe-tile__name">{name}</span>
                  <span className="fe-tile__zodiac">{BIRTH_ZODIAC[index]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {month !== null && profile && (
        <div
          className="fe-panel fe-rise"
          style={{ marginTop: "1.75rem" }}
          aria-live="polite"
        >
          <div className="fe-panel__head">
            <span className="fe-kicker">
              {BIRTH_MONTH_NAMES[month - 1]} · {BIRTH_ZODIAC[month - 1]}
            </span>
            <h2 className="fe-title">
              ویژگی‌های متولدین {BIRTH_MONTH_NAMES[month - 1]}
            </h2>
            <p className="fe-lead">{profile.about}</p>
          </div>

          <div className="fe-body">
            <div className="fe-chips" style={{ justifyContent: "center" }}>
              <span className="fe-chip">
                <span className="fe-chip__label">عنصر</span>
                {profile.element}
              </span>
              <span className="fe-chip">
                <span className="fe-chip__label">سیاره</span>
                {profile.planet}
              </span>
              <span className="fe-chip">
                <span className="fe-chip__label">سنگ</span>
                {profile.stone}
              </span>
              <span className="fe-chip">
                <span className="fe-chip__label">رنگ</span>
                {profile.color}
              </span>
              <span className="fe-chip">
                <span className="fe-chip__label">عدد</span>
                {toFa(profile.num)}
              </span>
            </div>

            <div className="fe-summary" style={{ marginTop: "1.1rem" }}>
              <div className="fe-summary__item">
                <span className="fe-summary__label">نقاط قوت</span>
                <p className="fe-summary__text">{profile.strong}</p>
              </div>
              <div className="fe-summary__item">
                <span className="fe-summary__label">مسیر رشد</span>
                <p className="fe-summary__text">{profile.grow}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {month !== null && (
        <div className="fe-panel" style={{ marginTop: "1.5rem" }}>
          <div className="fe-panel__head">
            <span className="fe-kicker">
              {daily ? daily.dateLabel : "فال امروز"}
            </span>
            <h2 className="fe-title">
              فال امروز متولدین {BIRTH_MONTH_NAMES[month - 1]}
            </h2>
          </div>

          <div className="fe-body">
            {daily ? (
              <>
                <p
                  style={{
                    color: "var(--fe-ink)",
                    fontSize: "0.9rem",
                    lineHeight: 2.2,
                    textAlign: "center",
                    maxWidth: "34rem",
                    margin: "0 auto",
                  }}
                >
                  {daily.general}
                </p>

                <div className="fe-spread-grid" data-count={3}>
                  {[
                    { label: "عشق", value: daily.love },
                    { label: "کار", value: daily.work },
                    { label: "مالی", value: daily.money },
                    { label: "حال و روز", value: daily.mood },
                  ].map((row) => (
                    <article key={row.label} className="fe-result">
                      <span className="fe-result__pos">{row.label}</span>
                      <p className="fe-result__text">{row.value}</p>
                    </article>
                  ))}
                </div>

                <div className="fe-chips" style={{ justifyContent: "center" }}>
                  <span className="fe-chip">
                    <span className="fe-chip__label">رنگ شانس</span>
                    {daily.color}
                  </span>
                  <span className="fe-chip">
                    <span className="fe-chip__label">عدد شانس</span>
                    {daily.number}
                  </span>
                  <span className="fe-chip">
                    <span className="fe-chip__label">حرف شانس</span>
                    {daily.letter}
                  </span>
                  <span className="fe-chip">
                    <span className="fe-chip__label">ساعت طلایی</span>
                    {daily.goldenHour}
                  </span>
                </div>

                <div className="fe-summary" style={{ marginTop: "1.1rem" }}>
                  <div className="fe-summary__item">
                    <span className="fe-summary__label">توصیه</span>
                    <p className="fe-summary__text">{daily.tip}</p>
                  </div>
                </div>

                <p className="fe-note">
                  فال امروز این ماه تا آخر امشب ثابت است؛ فردا دوباره سر بزن.
                </p>
              </>
            ) : (
              <p
                style={{
                  color: "var(--fe-muted)",
                  fontSize: "0.86rem",
                  textAlign: "center",
                }}
              >
                فال امروز در حال آماده‌شدن است…
              </p>
            )}

            <div className="fe-actions">
              <button
                type="button"
                onClick={() => setMonth(null)}
                className="fe-btn fe-btn--ghost"
              >
                تغییر ماه تولد
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
