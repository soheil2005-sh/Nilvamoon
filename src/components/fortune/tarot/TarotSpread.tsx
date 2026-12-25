"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { tarotCards, tarotReversedNote, type TarotCardData } from "@/data/fortunes/tarot";
import { shuffleForNewReading, useIsClient } from "@/lib/deck";
import { toFa } from "@/lib/fortune";

import TarotCard from "./TarotCard";
import {
  TAROT_POSITIONS,
  buildTarotInterpretation,
  describePosition,
  type DrawnTarotCard,
} from "./interpretation";

type SpreadSize = 1 | 3 | 7;

const SPREAD_OPTIONS: { size: SpreadSize; label: string; description: string }[] = [
  { size: 1, label: "تک‌کارتی", description: "یک پیام کوتاه و روشن" },
  { size: 3, label: "سه‌کارتی", description: "گذشته، حال و آینده" },
  { size: 7, label: "هفت‌کارتی", description: "بررسی کامل از هفت زاویه" },
];

export default function TarotSpread() {
  const [spreadSize, setSpreadSize] = useState<SpreadSize>(3);
  const [dealVersion, setDealVersion] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [drawn, setDrawn] = useState<DrawnTarotCard[] | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const isClient = useIsClient();

  // دست تاروت بعد از نصب بُر می‌خورد تا انتخاب‌ها هر بار تصادفی باشند.
  const deck = useMemo(() => {
    void dealVersion;

    if (!isClient) return tarotCards;

    return shuffleForNewReading(
      tarotCards,
      (card) => card.id,
      `tarot:${spreadSize}`,
      spreadSize,
    );
  }, [isClient, spreadSize, dealVersion]);

  useEffect(() => {
    if (!revealed || !drawn) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    resultRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [revealed, drawn]);

  function chooseSpread(size: SpreadSize) {
    setSpreadSize(size);
    setPicked([]);
    setDrawn(null);
    setRevealed(false);
    setHint(null);
    setDealVersion((version) => version + 1);
  }

  function togglePick(card: TarotCardData) {
    if (revealed) return;

    setHint(null);

    if (picked.includes(card.id)) {
      setPicked(picked.filter((id) => id !== card.id));
      return;
    }

    if (picked.length >= spreadSize) {
      setHint(
        `برای چیدمان ${SPREAD_OPTIONS.find((option) => option.size === spreadSize)?.label} فقط ${toFa(spreadSize)} کارت لازم است. یکی از کارت‌های انتخاب‌شده را بردار تا بتوانی کارت دیگری انتخاب کنی.`,
      );
      return;
    }

    const next = [...picked, card.id];
    setPicked(next);

    // آخرین کارت که انتخاب شد، چیدمان خودکار رو می‌شود.
    if (next.length === spreadSize) {
      reveal(next);
    }
  }

  function removeCard(cardId: string) {
    setPicked((current) => current.filter((id) => id !== cardId));
  }

  function reveal(ids: string[] = picked) {
    if (ids.length !== spreadSize) return;

    const positions = TAROT_POSITIONS[spreadSize];
    const result: DrawnTarotCard[] = ids.map((id, index) => ({
      card: deck.find((card) => card.id === id) ?? tarotCards[0],
      position: positions[index],
      reversed: Math.random() < 0.3,
    }));

    setHint(null);
    setDrawn(result);
    setRevealed(true);
  }

  function reset() {
    setPicked([]);
    setDrawn(null);
    setRevealed(false);
    setHint(null);
    setDealVersion((version) => version + 1);
  }

  const isComplete = picked.length === spreadSize;
  const interpretation = drawn ? buildTarotInterpretation(drawn, spreadSize) : null;

  return (
    <section id="tarot-fortune" className="fe" data-variant="tarot">
      <div className="fe-panel scroll-mt-24">
        <div className="fe-panel__head">
          <span className="fe-kicker">انتخاب نوع چیدمان</span>
          <h2 className="fe-title">دوست داری چند کارت بکشی؟</h2>
          <p className="fe-lead">
            نیتت را در ذهن مرور کن و نوع چیدمان را انتخاب کن. بعد از آن، از میان
            هفتاد و هشت کارت، کارت‌های خودت را بردار.
          </p>
        </div>

        <div className="fe-body">
          <div className="fe-choice-grid" role="group" aria-label="نوع چیدمان تاروت">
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

          <div className="fe-deck">
            <p className="fe-kicker" style={{ display: "flex", fontSize: "0.72rem" }}>
              دست کامل · ۷۸ کارت
            </p>

            <div className="fe-deck__grid" role="group" aria-label="کارت‌های تاروت">
              {deck.map((card, index) => {
                const isPicked = picked.includes(card.id);
                const pickOrder = picked.indexOf(card.id);
                const isBlocked = !isPicked && isComplete;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => togglePick(card)}
                    aria-pressed={isPicked}
                    aria-label={
                      isPicked
                        ? `کارت ${toFa(index + 1)}، انتخاب شده در جایگاه ${TAROT_POSITIONS[spreadSize][pickOrder]}`
                        : `کارت ${toFa(index + 1)}`
                    }
                    aria-disabled={isBlocked}
                    className={`fe-deck-card${isPicked ? " is-picked" : ""}`}
                    style={isBlocked ? { opacity: 0.55 } : undefined}
                  >
                    <span className="fe-deck-card__back" aria-hidden="true" />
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
                ? "انتخابت کامل شد؛ کارت‌ها رو شدند."
                : `کافی است ${toFa(spreadSize - picked.length)} کارت دیگر انتخاب کنی.`}
            </span>
          </div>

          {picked.length > 0 && (
            <div className="fe-chips" aria-label="کارت‌های انتخاب‌شده">
              {picked.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => removeCard(id)}
                  className="fe-chip"
                  aria-label={`حذف کارت ${toFa(index + 1)} از جایگاه ${TAROT_POSITIONS[spreadSize][index]}`}
                  style={{ cursor: "pointer" }}
                >
                  <span className="fe-chip__label">
                    {TAROT_POSITIONS[spreadSize][index]}
                  </span>
                  · کارت {toFa(index + 1)} ✕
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
              onClick={() => reveal()}
              disabled={!isComplete}
              className="fe-btn fe-btn--primary"
            >
              <span aria-hidden="true">✦</span>
              {revealed ? "نمایش دوبارهٔ تعبیر" : "نمایش تعبیر"}
            </button>

            <button type="button" onClick={reset} className="fe-btn fe-btn--ghost">
              شروع دوباره
            </button>
          </div>

          <p className="fe-note">
            کارت‌ها تصادفی بُر می‌خورند و به‌محض انتخاب آخرین کارت، تعبیر خودکار
            باز می‌شود.
          </p>
        </div>
      </div>

      <div ref={resultRef} className="scroll-mt-24">
        {drawn && (
          <div className="fe-panel fe-rise" style={{ marginTop: "1.75rem" }} aria-live="polite">
            <div className="fe-panel__head">
              <span className="fe-kicker">چیدمان {spreadSize === 1 ? "تک‌کارتی" : spreadSize === 3 ? "سه‌کارتی" : "هفت‌کارتی"}</span>
              <h2 className="fe-title">کارت‌های تاروت تو</h2>
              <p className="fe-lead">
                {toFa(spreadSize)} کارت برای نیت تو گشوده شد. جایگاه هر کارت،
                معنای آن را در این چیدمان دقیق‌تر می‌کند.
              </p>
            </div>

            <div className="fe-body">
              <div className="fe-spread-grid" data-count={spreadSize}>
                {drawn.map((item, index) => (
                  <TarotCard
                    key={item.card.id}
                    drawn={item}
                    revealed={revealed}
                    delay={index * 140}
                  />
                ))}
              </div>

              {interpretation && (
                <div
                  className="fe-panel"
                  style={{ marginTop: "1.5rem", background: "var(--fe-chip)" }}
                >
                  <div className="fe-body">
                    <h3 className="fe-title" style={{ fontSize: "1.05rem" }}>
                      {interpretation.headline}
                    </h3>

                    <div className="mt-4 space-y-3">
                      {interpretation.paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          style={{
                            color: "var(--fe-muted)",
                            fontSize: "0.86rem",
                            lineHeight: 2.2,
                          }}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    <div className="mt-5 space-y-3">
                      {drawn.map((item) => (
                        <p
                          key={item.card.id}
                          style={{
                            color: "var(--fe-ink)",
                            fontSize: "0.82rem",
                            lineHeight: 2.1,
                          }}
                        >
                          <strong style={{ color: "var(--fe-accent)" }}>
                            {item.position}:
                          </strong>{" "}
                          {describePosition(item.position)}{" "}
                          {item.reversed ? "این کارت وارونه آمده است. " : ""}
                        </p>
                      ))}
                    </div>

                    <p
                      className="mt-5"
                      style={{
                        color: "var(--fe-ink)",
                        fontSize: "0.86rem",
                        lineHeight: 2.2,
                        borderTop: "1px solid var(--fe-chip-line)",
                        paddingTop: "0.9rem",
                      }}
                    >
                      {interpretation.guidance}
                    </p>

                    <p className="fe-note" style={{ textAlign: "start" }}>
                      {tarotReversedNote}
                    </p>
                  </div>
                </div>
              )}

              <p className="fe-note">
                این تعبیر برداشتی نمادین از کارت‌هاست و می‌تواند فرصتی برای
                تأمل دربارهٔ شرایط و انتخاب‌هایت باشد.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
