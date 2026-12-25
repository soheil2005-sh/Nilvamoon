"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import type { SymbolEntry } from "@/data/fortunes/symbols";
import { shuffleForNewReading, useIsClient } from "@/lib/deck";
import { toFa } from "@/lib/fortune";

import { CardBack, CardFace, type CardVariant } from "./CardArt";
import { buildCardReading } from "./reading";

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
  { size: 1, label: "تک‌کارتی", description: "یک پیام کوتاه" },
  { size: 3, label: "سه‌کارتی", description: "گذشته، حال، آینده" },
  { size: 7, label: "هفت‌کارتی", description: "هفت زاویهٔ موضوع" },
];

type VariantCopy = {
  kicker: string;
  chooseTitle: string;
  chooseLead: string;
  pickTitle: string;
  deckCaption: string;
  dealVerb: string;
  resultTitle: string;
};

const COPY: Record<CardVariant, VariantCopy> = {
  coffee: {
    kicker: "دست کارت‌های قهوه",
    chooseTitle: "نیت کن و چیدمان کارت‌ها را انتخاب کن",
    chooseLead:
      "به موضوعی که در دلت داری فکر کن و انتخاب کن چند کارت از دست فال قهوه خوانده شود.",
    pickTitle: "از دست کارت‌های قهوه انتخاب کن",
    deckCaption: "کارت‌ها پشت‌رو هستند؛ هر کدام را که حس کردی بردار.",
    dealVerb: "چیدن کارت‌های فنجان",
    resultTitle: "خواندن کارت‌های قهوه",
  },
  tea: {
    kicker: "دست کارت‌های چای",
    chooseTitle: "نیت کن و چیدمان کارت‌ها را انتخاب کن",
    chooseLead:
      "برگ‌های چای شکل‌های خودشان را می‌سازند؛ نیتت را مرور کن و تعداد کارت‌ها را انتخاب کن.",
    pickTitle: "از دست کارت‌های چای انتخاب کن",
    deckCaption: "کارت‌ها پشت‌رو هستند؛ آرام نفس بکش و انتخاب کن.",
    dealVerb: "چیدن کارت‌های چای",
    resultTitle: "خواندن نقش‌های چای",
  },
  candle: {
    kicker: "دست کارت‌های شمع",
    chooseTitle: "نیت کن و چیدمان کارت‌ها را انتخاب کن",
    chooseLead:
      "شعله، دود و موم در فال شمع خوانده می‌شوند. نیتت را نگه دار و تعداد کارت‌ها را انتخاب کن.",
    pickTitle: "از دست کارت‌های شمع انتخاب کن",
    deckCaption: "کارت‌ها پشت‌رو هستند؛ به شعله فکر کن و کارتت را بردار.",
    dealVerb: "چیدن کارت‌های شمع",
    resultTitle: "خواندن نشانه‌های شمع",
  },
};

type CardFortuneSpreadProps = {
  variant: CardVariant;
  symbols: SymbolEntry[];
  noun: string;
  title: string;
  description: string;
};

export default function CardFortuneSpread({
  variant,
  symbols,
  noun,
  title,
  description,
}: CardFortuneSpreadProps) {
  const copy = COPY[variant];
  const [spreadSize, setSpreadSize] = useState<SpreadSize>(3);
  const [dealVersion, setDealVersion] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const isClient = useIsClient();

  // هر خوانش تازه یک دست تصادفی می‌گیرد. رندر اول (سرور و هیدریشن) همان
  // ترتیب داده را نشان می‌دهد و دست تصادفی فقط بعد از نصب ساخته می‌شود.
  const deck = useMemo(() => {
    void dealVersion;

    if (!isClient) return symbols;

    return shuffleForNewReading(
      symbols,
      (entry) => entry.name,
      `${variant}:${spreadSize}`,
      spreadSize,
    );
    // dealVersion هر «شروع دوباره» را به یک دست تازه تبدیل می‌کند.
  }, [isClient, symbols, variant, spreadSize, dealVersion]);

  useEffect(() => {
    if (!revealed) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    resultRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [revealed]);

  function chooseSpread(size: SpreadSize) {
    setSpreadSize(size);
    setPicked([]);
    setRevealed(false);
    setHint(null);
    setDealVersion((version) => version + 1);
  }

  function finish() {
    setHint(null);
    setRevealed(true);
  }

  function togglePick(entry: SymbolEntry) {
    if (revealed) return;

    setHint(null);

    if (picked.includes(entry.name)) {
      setPicked(picked.filter((name) => name !== entry.name));
      return;
    }

    if (picked.length >= spreadSize) {
      setHint(
        `برای چیدمان ${toFa(spreadSize)}‌${noun === "نماد" ? "نمادی" : "نشانه‌ای"} فقط ${toFa(spreadSize)} ${noun} لازم است. یکی از کارت‌های انتخاب‌شده را بردار تا ${noun} دیگری برگزینی.`,
      );
      return;
    }

    const next = [...picked, entry.name];
    setPicked(next);

    // آخرین کارت که انتخاب شد، تعبیر خودکار باز می‌شود.
    if (next.length === spreadSize) {
      finish();
    }
  }

  function reset() {
    setPicked([]);
    setRevealed(false);
    setHint(null);
    setDealVersion((version) => version + 1);
  }

  const isComplete = picked.length === spreadSize;
  const drawnEntries = picked
    .map((name) => deck.find((entry) => entry.name === name) ?? symbols.find((entry) => entry.name === name))
    .filter((entry): entry is SymbolEntry => Boolean(entry));

  const reading = revealed && drawnEntries.length === spreadSize
    ? buildCardReading(variant, drawnEntries, spreadSize)
    : null;

  return (
    <section id={`${variant}-fortune`} className="fe fc-spread" data-variant={variant}>
      <div className="fe-panel scroll-mt-24">
        <div className="fe-panel__head">
          <span className="fe-kicker">{copy.kicker}</span>
          <h2 className="fe-title">{copy.chooseTitle}</h2>
          <p className="fe-lead">{copy.chooseLead}</p>
        </div>

        <div className="fe-body">
          <div className="fe-choice-grid" role="group" aria-label="نوع چیدمان">
            {SPREAD_OPTIONS.map((option) => {
              const isActive = spreadSize === option.size;

              return (
                <button
                  key={option.size}
                  type="button"
                  onClick={() => chooseSpread(option.size)}
                  aria-pressed={isActive}
                  className={`fe-choice${isActive ? " is-active" : ""}`}
                >
                  <span className="fe-choice__count" aria-hidden="true">
                    {toFa(option.size)}
                  </span>
                  <span className="fe-choice__label">{option.label}</span>
                  <span className="fe-choice__desc">{option.description}</span>
                </button>
              );
            })}
          </div>

          <div className="fc-deck">
            <div className="fc-deck__head">
              <span className="fc-deck__label">
                دست {toFa(symbols.length)} کارتی · {copy.dealVerb}
              </span>
              <span className="fc-deck__hint">{copy.deckCaption}</span>
            </div>

            <div className="fc-deck__grid" role="group" aria-label={copy.pickTitle}>
              {deck.map((entry, index) => {
                const pickOrder = picked.indexOf(entry.name);
                const isPicked = pickOrder >= 0;
                const isBlocked = !isPicked && isComplete;

                return (
                  <button
                    key={entry.name}
                    type="button"
                    onClick={() => togglePick(entry)}
                    aria-pressed={isPicked}
                    aria-disabled={isBlocked}
                    aria-label={
                      isPicked
                        ? `${entry.name}، انتخاب‌شده در جایگاه ${POSITIONS[spreadSize][pickOrder]}`
                        : `کارت ${toFa(index + 1)}`
                    }
                    className={`fc-deck__card${isPicked ? " is-picked" : ""}`}
                    style={isBlocked ? { opacity: 0.55 } : undefined}
                  >
                    <span className="fc-deck__inner">
                      <span className="fc-deck__face fc-deck__face--back">
                        <CardBack variant={variant} />
                      </span>
                      <span className="fc-deck__face fc-deck__face--front">
                        <CardFace variant={variant} name={entry.name} index={index} />
                      </span>
                    </span>

                    {isPicked && (
                      <span className="fe-deck-card__badge" aria-hidden="true">
                        {toFa(pickOrder + 1)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="fe-status" aria-live="polite">
            <span className="fe-status__pill">
              <span className="fe-status__dot" aria-hidden="true" />
              انتخاب‌شده: {toFa(picked.length)} از {toFa(spreadSize)}
            </span>
            <span>
              {isComplete
                ? "کارت‌ها کامل شدند؛ تعبیر پایین باز شد."
                : `${toFa(spreadSize - picked.length)} ${noun} دیگر انتخاب کن.`}
            </span>
          </div>

          {picked.length > 0 && (
            <div className="fe-chips" aria-label="انتخاب‌های تو">
              {picked.map((name, index) => (
                <button
                  key={name}
                  type="button"
                  className="fe-chip"
                  onClick={() =>
                    setPicked((current) => current.filter((item) => item !== name))
                  }
                  aria-label={`حذف ${name} از جایگاه ${POSITIONS[spreadSize][index]}`}
                  style={{ cursor: "pointer" }}
                >
                  <span className="fe-chip__label">
                    {POSITIONS[spreadSize][index]}
                  </span>
                  · {name} ✕
                </button>
              ))}
            </div>
          )}

          {hint && (
            <p className="fe-note" role="status" style={{ color: "var(--fe-accent)" }}>
              {hint}
            </p>
          )}

          <div className="fe-actions">
            <button
              type="button"
              onClick={revealed ? reset : finish}
              disabled={!isComplete && !revealed}
              className="fe-btn fe-btn--primary"
            >
              <span aria-hidden="true">✦</span>
              {revealed ? "فال تازه" : "نمایش تعبیر"}
            </button>

            <button type="button" onClick={reset} className="fe-btn fe-btn--ghost">
              شروع دوباره
            </button>
          </div>

          <p className="fe-note">
            وقتی آخرین کارت را انتخاب کنی، تعبیر خودکار باز می‌شود. تا آن لحظه
            معنی کارت‌ها پنهان می‌ماند.
          </p>
        </div>
      </div>

      <div ref={resultRef} className="scroll-mt-24">
        {revealed && reading && drawnEntries.length === spreadSize && (
          <div className="fe-panel fe-rise" style={{ marginTop: "1.75rem" }} aria-live="polite">
            <div className="fe-panel__head">
              <span className="fe-kicker">{copy.resultTitle}</span>
              <h2 className="fe-title">{title}</h2>
              <p className="fe-lead">{description}</p>
            </div>

            <div className="fe-body">
              <div className="fe-spread-grid" data-count={spreadSize}>
                {drawnEntries.map((entry, index) => (
                  <article
                    key={entry.name}
                    className="fe-result fc-result"
                    aria-label={`${POSITIONS[spreadSize][index]}: ${entry.name}`}
                  >
                    <span className="fe-result__pos">
                      {POSITIONS[spreadSize][index]}
                    </span>

                    <div className="fe-card3d is-flipped">
                      <div
                        className="fe-card3d__inner"
                        style={{ "--flip-delay": `${index * 140}ms` } as CSSProperties}
                      >
                        <div
                          className="fe-card3d__face fe-card3d__face--front"
                          aria-hidden="true"
                        />
                        <div className="fe-card3d__face fe-card3d__face--back">
                          <CardFace
                            variant={variant}
                            name={entry.name}
                            index={deck.findIndex((item) => item.name === entry.name)}
                          />
                        </div>
                      </div>
                    </div>

                    <h3 className="fe-result__name">{entry.name}</h3>
                    <p className="fe-result__text">{entry.meaning}</p>
                  </article>
                ))}
              </div>

              <div className="fc-reading">
                <h3 className="fe-title" style={{ fontSize: "1.05rem" }}>
                  {reading.headline}
                </h3>

                <div className="fc-reading__body">
                  {reading.paragraphs.map((paragraph, index) => (
                    <p key={index} className="fc-reading__text">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="fe-summary" style={{ marginTop: "1.1rem" }}>
                  <div className="fe-summary__item">
                    <span className="fe-summary__label">توصیه</span>
                    <p className="fe-summary__text">{reading.advice}</p>
                  </div>
                  <div className="fe-summary__item">
                    <span className="fe-summary__label">زمان نمادین</span>
                    <p className="fe-summary__text">{reading.timing}</p>
                  </div>
                </div>
              </div>

              <p className="fe-note">
                {variant !== "coffee" &&
                  "این تعبیر برداشتی نمادین است و می‌تواند فرصتی برای تأمل دربارهٔ شرایط و انتخاب‌هایت باشد. "}
                این دست {toFa(symbols.length)} کارت دارد.
              </p>

              <div className="fe-actions">
                <button type="button" onClick={reset} className="fe-btn fe-btn--ghost">
                  شروع دوباره
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
