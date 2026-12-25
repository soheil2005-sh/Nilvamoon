import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import type { AtlasFallbackIcon, AtlasSymbol } from "@/data/atlas";

const GLYPHS: Record<AtlasFallbackIcon, ReactNode> = {
  forest: <><path d="M20 52V10L9 29h7L6 44h28L24 29h7L20 10Z" /><path d="M20 44v10" /><path d="M43 24l-8 13h5l-7 11h20l-7-11h5l-8-13Z" /><path d="M43 48v8" /><path d="M6 56h52" /></>,
  death: <><path d="M20 10h24M20 54h24" /><path d="M22 10c0 13 10 17 10 22s-10 9-10 22" /><path d="M42 10c0 13-10 17-10 22s10 9 10 22" /><path d="M26 22h12M26 42h12" /></>,
  child: <><circle cx="32" cy="16" r="8" /><path d="M32 24v18" /><path d="M32 30l-13-8M32 30l13-8" /><path d="M32 42l-10 12M32 42l10 12" /></>,
  tower: <><path d="M22 56V22h20v34" /><path d="M18 56h28M26 22v-8h12v8" /><path d="M27 32h10M27 41h10M27 50h10" /><path d="M49 7l-8 15h7l-5 12" /></>,
  sun: <><circle cx="32" cy="32" r="12" /><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M50 14l-6 6M20 44l-6 6" /></>,
  moon: <><path d="M41 8a24 24 0 1 0 15 38A19 19 0 0 1 41 8Z" /><path d="M46 16l1.6 4.4L52 22l-4.4 1.6L46 28l-1.6-4.4L40 22l4.4-1.6L46 16Z" /></>,
  hamsa: <><path d="M22 54c-5-4-8-10-8-17V28c0-2.5 4-2.5 4 0v-6c0-3 5-3 5 0v-4c0-3 5-3 5 0v3c0-3 5-3 5 0v10c0-2.5 5-2.5 5 1v6c0 8-4 13-8 16Z" /><circle cx="29" cy="36" r="4" /><path d="M13 22c-4-4-5-8-3-11M45 22c3-2 5-5 4-9" /></>,
};

const CATEGORY_LABELS: Record<string, string> = {
  dream: "نماد خواب",
  tarot: "نماد تاروت",
  ancient: "نماد کهن",
};

/* نقطه‌ی تمرکز تصویر در قاب اصلی صفحه‌ی جزئیات (برش افقی). */
const DETAIL_FOCUS: Record<string, string> = {
  "/images/atlas/dream/dream-water.webp": "center 46%",
  "/images/atlas/dream/dream-snake.webp": "center 36%",
  "/images/atlas/dream/dream-house.webp": "center 46%",
  "/images/atlas/dream/dream-mirror.webp": "center 42%",
  "/images/atlas/dream/dream-flying.webp": "center 42%",
  "/images/atlas/dream/dream-falling.webp": "center 45%",
  "/images/atlas/ancient/ancient-tree-of-life-fixed.webp": "center 48%",
  "/images/atlas/ancient/ancient-serpent-fixed.webp": "center 48%",
  "/images/atlas/ancient/ancient-evil-eye-fixed.webp": "center 50%",
  "/images/atlas/ancient/ancient-ankh.webp": "center 44%",
  "/images/atlas/ancient/ancient-spiral.webp": "center 48%",
};

/* نقطه‌ی تمرکز تصویر در کارت‌های فهرست (برش ۴:۳). */
const CARD_FOCUS: Record<string, string> = {
  "/images/atlas/dream/dream-snake.webp": "center 42%",
  "/images/atlas/ancient/ancient-tree-of-life-fixed.webp": "center 46%",
};

export default function AtlasSymbolMedia({
  symbol,
  sizes,
  priority = false,
  variant = "card",
  className,
}: {
  symbol: AtlasSymbol;
  sizes: string;
  priority?: boolean;
  variant?: "card" | "detail";
  className?: string;
}) {
  const categoryLabel =
    CATEGORY_LABELS[symbol.category] ?? symbol.category;

  if (variant === "detail") {
    if (symbol.image) {
      const focus = DETAIL_FOCUS[symbol.image];

      return (
        <div className={`nv-atlas-art${className ? ` ${className}` : ""}`}>
          <Image
            src={symbol.image}
            alt={symbol.imageAlt}
            fill
            sizes={sizes}
            priority={priority}
            className="nv-atlas-art__img"
            style={
              focus
                ? ({ objectPosition: focus } satisfies CSSProperties)
                : undefined
            }
          />

          {/* تیره‌شدن تدریجی از بالا به پایین */}
          <span className="nv-atlas-art__gradient" aria-hidden="true" />
          {/* تارشدن تدریجی: بالا واضح، پایین تار */}
          <span className="nv-atlas-art__blur" aria-hidden="true" />
          {/* خط نازک و براق دور قاب */}
          <span className="nv-atlas-art__sheen" aria-hidden="true" />

          <span className="nv-atlas-art__badge">
            <span className="nv-atlas-art__badge-dot" aria-hidden="true" />
            {categoryLabel}
          </span>

          <div className="nv-atlas-art__content">
            <div className="nv-atlas-art__panel">
              <span className="nv-atlas-art__mark" aria-hidden="true">
                ✦
              </span>
              <h1 className="nv-atlas-art__title-text">{symbol.name}</h1>
              <span className="nv-atlas-art__rule" aria-hidden="true" />
              <p className="nv-atlas-art__lead">{symbol.shortDescription}</p>
            </div>
          </div>
        </div>
      );
    }

    const icon = symbol.fallbackIcon ?? "sun";

    return (
      <div
        className={`nv-atlas-art nv-atlas-art--fallback${
          className ? ` ${className}` : ""
        }`}
      >
        <span className="nv-atlas-art__glyph" aria-hidden="true">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {GLYPHS[icon]}
          </svg>
        </span>
        <span className="nv-atlas-art__gradient" aria-hidden="true" />
        <span className="nv-atlas-art__sheen" aria-hidden="true" />
        <span className="nv-atlas-art__badge">
          <span className="nv-atlas-art__badge-dot" aria-hidden="true" />
          {categoryLabel}
        </span>
        <div className="nv-atlas-art__content">
          <div className="nv-atlas-art__panel">
            <span className="nv-atlas-art__mark" aria-hidden="true">
              ✦
            </span>
            <h1 className="nv-atlas-art__title-text">{symbol.name}</h1>
            <span className="nv-atlas-art__rule" aria-hidden="true" />
            <p className="nv-atlas-art__lead">{symbol.shortDescription}</p>
          </div>
        </div>
      </div>
    );
  }

  if (symbol.image) {
    const focus = CARD_FOCUS[symbol.image];

    return (
      <span className={`nv-atlas-media${className ? ` ${className}` : ""}`}>
        <Image
          src={symbol.image}
          alt={symbol.imageAlt}
          fill
          sizes={sizes}
          priority={priority}
          className="nv-atlas-media__img"
          style={
            focus ? ({ objectPosition: focus } satisfies CSSProperties) : undefined
          }
        />
      </span>
    );
  }

  const icon = symbol.fallbackIcon ?? "sun";

  return (
    <span
      className={`nv-atlas-media nv-atlas-media--fallback${
        className ? ` ${className}` : ""
      }`}
      role="img"
      aria-label={symbol.imageAlt}
    >
      <span className="nv-atlas-glyph" aria-hidden="true">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {GLYPHS[icon]}
        </svg>
      </span>
      <span className="nv-atlas-glyph__label" aria-hidden="true">
        {symbol.name}
      </span>
    </span>
  );
}
