"use client";

import { useState } from "react";

import {
  SYMBOL_ADVICE,
  SYMBOL_TIMES,
  type SymbolEntry,
} from "@/data/fortunes/symbols";
import { pickMany, pickOne, toFa } from "@/lib/fortune";

type SpreadSize = 1 | 3 | 7;

const POSITIONS: Record<SpreadSize, string[]> = {
  1: ["پیام"],
  3: ["گذشته", "حال", "آینده"],
  7: [
    "وضعیت فعلی",
    "چالش",
    "گذشته",
    "آینده نزدیک",
    "امید و ترس",
    "توصیه",
    "نتیجه نهایی",
  ],
};

const SPREAD_OPTIONS: { size: SpreadSize; label: string; description: string }[] = [
  { size: 1, label: "تک کارتی", description: "یک پیام کوتاه برای نیتت" },
  { size: 3, label: "سه کارتی", description: "نگاهی به گذشته، حال و آینده" },
  { size: 7, label: "هفت کارتی (کامل)", description: "بررسی موضوع از هفت زاویه" },
];

type DrawnSymbol = {
  entry: SymbolEntry;
  position: string;
};

type SymbolReadingProps = {
  title: string;
  symbols: SymbolEntry[];
  noun: string;
};

export default function SymbolReading({
  title,
  symbols,
  noun,
}: SymbolReadingProps) {
  const [spreadSize, setSpreadSize] = useState<SpreadSize>(3);
  const [reading, setReading] = useState<DrawnSymbol[] | null>(null);
  const [advice, setAdvice] = useState<string | null>(null);
  const [timing, setTiming] = useState<string | null>(null);

  function chooseSpread(size: SpreadSize) {
    setSpreadSize(size);
    setReading(null);
    setAdvice(null);
    setTiming(null);
  }

  function drawSymbols() {
    const picks = pickMany(symbols, spreadSize);

    setReading(
      picks.map((entry, index) => ({
        entry,
        position: POSITIONS[spreadSize][index],
      }))
    );
    setAdvice(pickOne(SYMBOL_ADVICE));
    setTiming(pickOne(SYMBOL_TIMES));
  }

  return (
    <section className="mx-auto max-w-4xl" aria-label={title}>
      <div
        className="rounded-3xl border p-6 sm:p-8"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
        }}
      >
        <div className="text-center">
          <p className="text-sm font-medium" style={{ color: "var(--gold-text)" }}>
            انتخاب نوع چیدمان
          </p>

          <h2
            className="mt-3 text-xl font-bold sm:text-2xl"
            style={{ color: "var(--foreground)" }}
          >
            چند {noun} برایت انتخاب شود؟
          </h2>

          <p className="mt-3 text-sm leading-8" style={{ color: "var(--muted)" }}>
            نیتت را در ذهن مرور کن و نوع چیدمان را انتخاب کن. هر {noun} یک نشانه
            است و کنار هم، تصویری کامل‌تر می‌سازند.
          </p>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {SPREAD_OPTIONS.map((option) => {
            const isSelected = spreadSize === option.size;

            return (
              <button
                key={option.size}
                type="button"
                onClick={() => chooseSpread(option.size)}
                aria-pressed={isSelected}
                className="rounded-2xl border p-4 text-center transition"
                style={{
                  borderColor: isSelected ? "var(--plum)" : "var(--border)",
                  background: isSelected ? "var(--surface)" : "transparent",
                  color: "var(--foreground)",
                }}
              >
                <span className="block font-bold">{option.label}</span>
                <span
                  className="mt-2 block text-xs leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={drawSymbols}
            className="inline-flex min-h-14 items-center justify-center rounded-full px-9 py-3 text-sm font-bold text-white transition hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, var(--plum), var(--violet))",
              boxShadow: "0 10px 28px rgba(125, 58, 96, 0.24)",
            }}
          >
            {reading ? "گرفتن فال تازه" : "نیت کردم، فال را بگیر"}
          </button>
        </div>
      </div>

      {reading && (
        <div className="mt-10" aria-live="polite" aria-atomic="true">
          <div className="mb-6 text-center">
            <h2
              className="text-xl font-bold sm:text-2xl"
              style={{ color: "var(--foreground)" }}
            >
              {title}
            </h2>
            <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
              {spreadSize.toLocaleString("fa-IR")} {noun} برای نیتت انتخاب شد.
            </p>
          </div>

          <div
            className={
              spreadSize === 1
                ? "mx-auto max-w-xl"
                : "grid gap-4 sm:grid-cols-2"
            }
          >
            {reading.map(({ entry, position }, index) => (
              <article
                key={`${entry.name}-${index}`}
                className="rounded-3xl border p-6"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <p
                  className="mb-4 text-xs font-medium"
                  style={{ color: "var(--gold-text)" }}
                >
                  {position}
                </p>

                <h3
                  className="text-lg font-bold"
                  style={{ color: "var(--foreground)" }}
                >
                  {entry.name}
                </h3>

                <p
                  className="mt-4 text-sm leading-8"
                  style={{ color: "var(--muted)" }}
                >
                  {entry.meaning}
                </p>
              </article>
            ))}
          </div>

          {advice && timing && (
            <div
              className="mx-auto mt-6 max-w-2xl rounded-3xl border p-6"
              style={{
                background: "var(--glass-bg)",
                borderColor: "var(--glass-border)",
              }}
            >
              <p className="text-sm leading-8" style={{ color: "var(--foreground)" }}>
                <strong>توصیه:</strong> {advice}
              </p>
              <p className="mt-2 text-sm leading-8" style={{ color: "var(--foreground)" }}>
                <strong>زمان:</strong> {timing}
              </p>
            </div>
          )}

          <p
            className="mx-auto mt-7 max-w-2xl text-center text-xs leading-7"
            style={{ color: "var(--muted)" }}
          >
            این تعبیر برداشتی نمادین است و می‌تواند فرصتی برای تأمل درباره
            شرایط و انتخاب‌هایت باشد.{" "}
            {toFa(symbols.length)} {noun} در این مجموعه وجود دارد.
          </p>
        </div>
      )}
    </section>
  );
}
