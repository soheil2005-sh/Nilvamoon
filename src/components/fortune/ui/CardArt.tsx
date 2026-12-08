import type { CSSProperties } from "react";

import { toFa } from "@/lib/fortune";

import SymbolGlyph from "./Glyphs";

export type CardVariant = "coffee" | "tea" | "candle";

/**
 * پشت کارت‌های فال قهوه، چای و شمع.
 * هر فال الگوی خودش را دارد تا دست کارت‌ها هویت جداگانه داشته باشد.
 */
export function CardBack({ variant }: { variant: CardVariant }) {
  return (
    <span className={`fc-back fc-back--${variant}`} aria-hidden="true">
      <span className="fc-back__lace" />

      <span className="fc-back__mark">
        {variant === "coffee" && (
          <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <ellipse cx="20" cy="20" rx="9" ry="13" transform="rotate(-28 20 20)" />
            <path d="M15 28c3-5 7-11 10-16" opacity="0.65" />
          </svg>
        )}

        {variant === "tea" && (
          <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 8C18 8 9 15 9 25c10 2 20-4 23-17Z" />
            <path d="M11 30c4-8 10-13 18-17" opacity="0.65" />
          </svg>
        )}

        {variant === "candle" && (
          <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 8c5.5 7.5 8 11.5 8 16a8 8 0 0 1-16 0c0-4.5 2.5-8.5 8-16Z" />
            <path d="M20 17c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7Z" opacity="0.7" />
          </svg>
        )}
      </span>

      <span className="fc-back__rule" />
    </span>
  );
}

/**
 * روی کارت: نشانه به‌همراه قاب و تزئین مخصوص همان فال.
 */
export function CardFace({
  variant,
  name,
  index,
}: {
  variant: CardVariant;
  name: string;
  index: number;
}) {
  return (
    <span
      className={`fc-face fc-face--${variant}`}
      style={{ "--fc-shift": `${(index % 5) - 2}` } as CSSProperties}
      aria-hidden="true"
    >
      <span className="fc-face__num">{toFa(index + 1)}</span>
      <span className="fc-face__lace" />
      <span className="fc-face__halo" />

      <span className="fc-face__glyph">
        <SymbolGlyph name={name} />
      </span>

      <span className="fc-face__name">{name}</span>
    </span>
  );
}
