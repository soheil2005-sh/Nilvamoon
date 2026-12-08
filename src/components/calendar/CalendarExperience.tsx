"use client";

import { useMemo, useState } from "react";

import {
  SYSTEM_LABELS,
  SYSTEM_MONTHS,
  WEEKDAYS_SHORT,
  type CalendarSystem,
  type GregorianDate,
  cellKey,
  describeDate,
  faNumber,
  formatSystemDate,
  monthLength,
  monthStart,
  shiftMonth,
  toSystem,
  weekdayIndex,
} from "@/lib/calendar";
import { useToday } from "@/lib/use-today";

const SYSTEMS: CalendarSystem[] = ["jalali", "hijri", "gregorian"];

type View = { year: number; month: number };

type Cell = {
  gregorian: GregorianDate;
  primaryDay: number;
  alts: number[];
  label: string;
};

function addDays(date: GregorianDate, days: number): GregorianDate {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + days));
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  };
}

export default function CalendarExperience() {
  const today = useToday();
  const [system, setSystem] = useState<CalendarSystem>("jalali");
  const [viewState, setViewState] = useState<View | null>(null);
  const [picked, setPicked] = useState<GregorianDate | null>(null);

  const view = useMemo<View | null>(() => {
    if (viewState) return viewState;
    if (!today) return null;

    const current = toSystem(system, today.year, today.month, today.day);
    return current ? { year: current.year, month: current.month } : null;
  }, [viewState, today, system]);

  const selected = picked ?? today;

  const grid = useMemo(() => {
    if (!view) return { cells: [] as Cell[], error: false, offset: 0 };

    const start = monthStart(system, view.year, view.month);
    const length = monthLength(system, view.year, view.month);

    if (!start || length === 0) {
      return { cells: [] as Cell[], error: true, offset: 0 };
    }

    const offset = weekdayIndex(start.year, start.month, start.day);
    const cells: Cell[] = [];

    for (let index = 0; index < length; index += 1) {
      const gregorian = addDays(start, index);
      const all = describeDate(gregorian.year, gregorian.month, gregorian.day);
      const parts = {
        jalali: all.jalali
          ? toSystem("jalali", gregorian.year, gregorian.month, gregorian.day)
          : null,
        hijri: toSystem("hijri", gregorian.year, gregorian.month, gregorian.day),
        gregorian,
      };

      const primary = parts[system];
      const alts =
        system === "jalali"
          ? [parts.gregorian.day, parts.hijri?.day]
          : system === "hijri"
            ? [parts.gregorian.day, parts.jalali?.day]
            : [parts.jalali?.day, parts.hijri?.day];

      cells.push({
        gregorian,
        primaryDay: primary?.day ?? 0,
        alts: alts.filter(
          (value): value is number => typeof value === "number" && value > 0
        ),
        label: [
          primary
            ? `${formatSystemDate(system, primary)} ${SYSTEM_LABELS[system]}`
            : null,
          `${all.weekday}، ${all.gregorian} میلادی`,
          all.jalali ? `${all.jalali} شمسی` : null,
          all.hijri ? `${all.hijri} قمری` : null,
        ]
          .filter(Boolean)
          .join("، "),
      });
    }

    return { cells, error: false, offset };
  }, [view, system]);

  function selectSystem(next: CalendarSystem) {
    if (next === system) return;

    if (viewState && view) {
      const start = monthStart(system, view.year, view.month);

      if (start) {
        const converted = toSystem(next, start.year, start.month, start.day);
        if (converted) {
          setViewState({ year: converted.year, month: converted.month });
        }
      }
    } else {
      setViewState(null);
    }

    setSystem(next);
  }

  function move(delta: number) {
    if (!view) return;
    setViewState(shiftMonth(system, view.year, view.month, delta));
  }

  function goToday() {
    setPicked(null);
    setViewState(null);
  }

  if (!today || !view) {
    return (
      <div className="nv-cal" aria-busy="true">
        <div className="nv-cal__skeleton">
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="nv-cal__loading">در حال آماده‌سازی تقویم…</p>
      </div>
    );
  }

  const monthName = SYSTEM_MONTHS[system][view.month - 1];
  const selectedInfo = selected
    ? describeDate(selected.year, selected.month, selected.day)
    : null;
  const isTodaySelected = selected ? cellKey(selected) === cellKey(today) : false;

  const altLabels =
    system === "jalali"
      ? ["م", "ق"]
      : system === "hijri"
        ? ["م", "ش"]
        : ["ش", "ق"];

  return (
    <div className="nv-cal" aria-labelledby="nv-cal-title">
      <div className="nv-cal__top">
        <div className="nv-cal__heading">
          <p className="nv-cal__kicker">تقویم سه‌گانه</p>
          <h2 id="nv-cal-title" className="nv-cal__month">
            {monthName} <span>{faNumber(view.year)}</span>
          </h2>
        </div>

        <div className="nv-cal__systems" role="group" aria-label="گاه‌شماری اصلی">
          {SYSTEMS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => selectSystem(item)}
              aria-pressed={system === item}
              className={`nv-cal__system${system === item ? " is-active" : ""}`}
            >
              {SYSTEM_LABELS[item]}
            </button>
          ))}
        </div>
      </div>

      <div className="nv-cal__toolbar">
        <button
          type="button"
          onClick={() => move(-1)}
          className="nv-cal__nav"
          aria-label="ماه قبل"
        >
          <span aria-hidden="true">›</span>
          ماه قبل
        </button>

        <button type="button" onClick={goToday} className="nv-cal__today-button">
          <span aria-hidden="true">✦</span>
          برو به امروز
        </button>

        <button
          type="button"
          onClick={() => move(1)}
          className="nv-cal__nav"
          aria-label="ماه بعد"
        >
          ماه بعد
          <span aria-hidden="true">‹</span>
        </button>
      </div>

      {grid.error ? (
        <div className="nv-cal__error" role="alert">
          <strong>این ماه در بازه‌ی پشتیبانی‌شده‌ی تقویم قمری نیست.</strong>
          <p>
            تقویم قمری این صفحه بر پایه‌ی داده‌های ام‌القری کار می‌کند و فقط
            برای بازه‌ای مشخص دقیق است. برای ماه‌های دیگر، گاه‌شماری شمسی یا
            میلادی را انتخاب کن.
          </p>
        </div>
      ) : (
        <>
          <div className="nv-cal__weekdays" aria-hidden="true">
            {WEEKDAYS_SHORT.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div
            className="nv-cal__grid"
            key={`${system}-${view.year}-${view.month}`}
            role="group"
            aria-label={`روزهای ${monthName} ${faNumber(view.year)}`}
          >
            {Array.from({ length: grid.offset }).map((_, index) => (
              <span
                key={`pad-${index}`}
                className="nv-cal__cell nv-cal__cell--empty"
                aria-hidden="true"
              />
            ))}

            {grid.cells.map((cell) => {
              const isToday = cellKey(cell.gregorian) === cellKey(today);
              const isSelected = selected
                ? cellKey(cell.gregorian) === cellKey(selected)
                : false;

              return (
                <button
                  key={cellKey(cell.gregorian)}
                  type="button"
                  onClick={() => setPicked(cell.gregorian)}
                  aria-label={cell.label}
                  aria-current={isToday ? "date" : undefined}
                  aria-pressed={isSelected}
                  className={[
                    "nv-cal__cell",
                    isToday ? "is-today" : "",
                    isSelected ? "is-selected" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className="nv-cal__day">
                    {faNumber(cell.primaryDay)}
                  </span>
                  <span className="nv-cal__alts" aria-hidden="true">
                    {cell.alts.map((value, index) => (
                      <span key={index}>
                        <i>{altLabels[index]}</i>
                        {faNumber(value)}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="nv-cal__legend">
            عدد بزرگ، روزِ گاه‌شماری انتخاب‌شده است؛ دو عدد کوچک، روزِ میلادی و
            قمری همان روز هستند.
          </p>
        </>
      )}

      {selectedInfo && (
        <div className="nv-cal__selection">
          <div className="nv-cal__selection-head">
            <p className="nv-cal__selection-title">
              {isTodaySelected ? "امروز" : "روز انتخاب‌شده"}
            </p>
            <p className="nv-cal__selection-weekday">{selectedInfo.weekday}</p>
          </div>

          <dl className="nv-cal__dates">
            <div>
              <dt>شمسی</dt>
              <dd>{selectedInfo.jalali ?? "—"}</dd>
            </div>
            <div>
              <dt>قمری</dt>
              <dd>{selectedInfo.hijri ?? "خارج از بازه"}</dd>
            </div>
            <div>
              <dt>میلادی</dt>
              <dd>{selectedInfo.gregorian}</dd>
            </div>
          </dl>
        </div>
      )}

      <p className="nv-cal__source">
        تقویم قمری بر پایه‌ی قرارداد <strong>ام‌القری</strong> محاسبه می‌شود؛
        ممکن است با تاریخ اعلام‌شده بر اساس رویت هلال در برخی مناطق یک روز
        اختلاف داشته باشد.
      </p>
    </div>
  );
}
