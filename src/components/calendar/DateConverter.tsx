"use client";

import { useMemo, useState } from "react";

import {
  SYSTEM_LABELS,
  SYSTEM_MONTHS,
  type CalendarSystem,
  type DateParts,
  describeDate,
  faNumber,
  faNumberPadded,
  formatSystemDate,
  fromSystem,
  gregorianMonthLength,
  monthLength,
  toEnglishDigits,
  toSystem,
} from "@/lib/calendar";
import { useToday } from "@/lib/use-today";

const SYSTEMS: CalendarSystem[] = ["jalali", "gregorian", "hijri"];

const SYSTEM_HINT: Record<CalendarSystem, string> = {
  jalali: "مثلاً ۱۳۷۰ / ۰۱ / ۰۱",
  gregorian: "مثلاً ۱۹۹۱ / ۰۳ / ۲۱",
  hijri: "مثلاً ۱۴۱۱ / ۰۹ / ۰۵",
};

function clampDay(system: CalendarSystem, year: number, month: number, day: number) {
  const length = monthLength(system, year, month) || 31;
  return Math.min(Math.max(day, 1), length);
}

export default function DateConverter() {
  const today = useToday();
  const [source, setSource] = useState<CalendarSystem>("jalali");
  const [draft, setDraft] = useState<DateParts | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [copyError, setCopyError] = useState(false);

  const initial = useMemo(() => {
    if (!today) return null;
    return toSystem("jalali", today.year, today.month, today.day);
  }, [today]);

  const parts = draft ?? initial;

  const result = useMemo(() => {
    if (!parts) return null;

    const gregorian = fromSystem(source, parts);
    if (!gregorian) return null;

    const jalali = toSystem(
      "jalali",
      gregorian.year,
      gregorian.month,
      gregorian.day
    );
    const hijri = toSystem("hijri", gregorian.year, gregorian.month, gregorian.day);

    return {
      gregorian,
      jalali,
      hijri,
      info: describeDate(gregorian.year, gregorian.month, gregorian.day),
    };
  }, [parts, source]);

  if (!parts) {
    return (
      <div className="nv-conv" aria-busy="true">
        <p className="nv-conv__kicker">ابزار تبدیل تاریخ</p>
        <p className="nv-cal__loading">در حال آماده‌سازی ابزار…</p>
      </div>
    );
  }

  const current: DateParts = parts;

  const monthDays =
    source === "gregorian"
      ? gregorianMonthLength(current.year, current.month)
      : monthLength(source, current.year, current.month) || 31;

  function update(next: Partial<DateParts>) {
    setDraft(() => {
      const merged = { ...current, ...next };
      merged.day = clampDay(source, merged.year, merged.month, merged.day);
      return merged;
    });

    setCopied(null);
    setCopyError(false);
  }

  function switchSystem(next: CalendarSystem) {
    if (source === next) return;

    const gregorian = fromSystem(source, current);
    const converted = gregorian
      ? toSystem(next, gregorian.year, gregorian.month, gregorian.day)
      : null;

    setSource(next);
    setDraft(converted);
    setCopied(null);
    setCopyError(false);
  }

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setCopyError(false);
    } catch {
      setCopied(null);
      setCopyError(true);
    }
  }

  const rows = result
    ? ([
        {
          key: "jalali",
          label: "هجری شمسی",
          value: result.jalali
            ? formatSystemDate("jalali", result.jalali)
            : "خارج از بازه",
          full: result.info.jalali,
        },
        {
          key: "hijri",
          label: "هجری قمری (ام‌القری)",
          value: result.hijri
            ? formatSystemDate("hijri", result.hijri)
            : "خارج از بازه",
          full: result.info.hijri,
        },
        {
          key: "gregorian",
          label: "میلادی",
          value: formatSystemDate("gregorian", result.gregorian),
          full: result.info.gregorian,
        },
      ] as const)
    : [];

  return (
    <div className="nv-conv">
      <div className="nv-conv__head">
        <div>
          <p className="nv-conv__kicker">ابزار تبدیل تاریخ</p>
          <h2 className="nv-conv__title">تاریخ را بین سه تقویم تبدیل کن</h2>
        </div>

        <div className="nv-conv__systems" role="group" aria-label="تقویم مبدأ">
          {SYSTEMS.map((system) => (
            <button
              key={system}
              type="button"
              onClick={() => switchSystem(system)}
              aria-pressed={source === system}
              className={`nv-conv__system${source === system ? " is-active" : ""}`}
            >
              {SYSTEM_LABELS[system]}
            </button>
          ))}
        </div>
      </div>

      <div className="nv-conv__fields">
        <label className="nv-field">
          <span>سال</span>
          <input
            type="text"
            inputMode="numeric"
            value={faNumber(current.year)}
            onChange={(event) => {
              const value = Number(
                toEnglishDigits(event.target.value).replace(/\D/g, "")
              );
              if (value > 0) update({ year: value });
            }}
            aria-label={`سال ${SYSTEM_LABELS[source]}`}
          />
          <small>{SYSTEM_HINT[source]}</small>
        </label>

        <label className="nv-field">
          <span>ماه</span>
          <select
            value={current.month}
            onChange={(event) => update({ month: Number(event.target.value) })}
            aria-label={`ماه ${SYSTEM_LABELS[source]}`}
          >
            {SYSTEM_MONTHS[source].map((month, index) => (
              <option key={month} value={index + 1}>
                {faNumberPadded(index + 1)} — {month}
              </option>
            ))}
          </select>
        </label>

        <label className="nv-field">
          <span>روز</span>
          <select
            value={Math.min(current.day, monthDays)}
            onChange={(event) => update({ day: Number(event.target.value) })}
            aria-label={`روز ${SYSTEM_LABELS[source]}`}
          >
            {Array.from({ length: monthDays }, (_, index) => (
              <option key={index + 1} value={index + 1}>
                {faNumber(index + 1)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {!result ? (
        <p className="nv-conv__error" role="alert">
          این تاریخ قابل تبدیل نیست. سال را در بازه‌ی پشتیبانی‌شده وارد کن؛
          تقویم قمری برای سال‌های دورتر از بازه‌ی ام‌القری نتیجه نمی‌دهد.
        </p>
      ) : (
        <div className="nv-conv__result" aria-live="polite">
          <p className="nv-conv__result-head">
            <span aria-hidden="true">✦</span>
            {result.info.weekday} — نتیجه‌ی تبدیل
          </p>

          <ul className="nv-conv__rows">
            {rows.map((row) => (
              <li
                key={row.key}
                className={`nv-conv__row${row.key === source ? " is-source" : ""}`}
              >
                <span className="nv-conv__label">
                  {row.label}
                  {row.key === source && <i className="nv-conv__badge">مبدأ</i>}
                </span>

                <strong
                  className="nv-conv__value"
                  aria-label={row.full ?? row.value}
                >
                  {row.value}
                </strong>

                <button
                  type="button"
                  className="nv-conv__copy"
                  onClick={() => copy(row.key, row.full ?? row.value)}
                  aria-label={`کپی تاریخ ${row.label}`}
                >
                  {copied === row.key ? "کپی شد ✓" : "کپی"}
                </button>
              </li>
            ))}
          </ul>

          {copyError && (
            <p className="nv-conv__error" role="alert">
              مرورگر اجازه‌ی کپی نداد؛ می‌توانی تاریخ را دستی انتخاب کنی.
            </p>
          )}

          <p className="nv-conv__foot">
            مبنا: تقویم شمسی رسمی ایران و تقویم قمری ام‌القری. برای تاریخ‌های
            قمری ممکن است رویت هلال در منطقه‌ی تو یک روز اختلاف ایجاد کند.
          </p>
        </div>
      )}
    </div>
  );
}
