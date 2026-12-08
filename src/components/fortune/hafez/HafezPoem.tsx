
"use client";

import { useState } from "react";
import Image from "next/image";

type HafezPoemProps = {
  number: number;
  couplets: readonly (readonly [string, string])[];
  fontClassName: string;
  imageUrl?: string;
  imageAlt?: string;
};

const PREVIEW_COUPLETS = 3;

export default function HafezPoem({
  number,
  couplets,
  fontClassName,
  imageUrl,
  imageAlt,
}: HafezPoemProps) {
  const [expanded, setExpanded] = useState(false);

  const visibleCouplets = expanded
    ? couplets
    : couplets.slice(0, PREVIEW_COUPLETS);

  const hasMore = couplets.length > PREVIEW_COUPLETS;

  return (
    <section
      className="overflow-hidden rounded-[2rem] border p-5 sm:p-9"
      style={{
        background: "var(--surface)",
        borderColor: "var(--glass-border)",
        boxShadow: "var(--glass-shadow)",
      }}
      aria-labelledby="hafez-poem-title"
    >
      {/* عنوان غزل */}
      <div className="flex flex-col items-center gap-2 text-center">
        <p
          className="text-xs font-semibold tracking-[.18em]"
          style={{ color: "var(--gold-text)" }}
        >
          دیوان حافظ · غزل برگزیده
        </p>

        <h2
          id="hafez-poem-title"
          className="text-base font-bold sm:text-lg"
          style={{ color: "var(--foreground)" }}
        >
          غزل شمارهٔ {number.toLocaleString("fa-IR")}
        </h2>

        <div
          className="mt-2 h-px w-20"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--gold-text), transparent)",
          }}
        />
      </div>

      {/* تصویر اختصاصی غزل */}
      {imageUrl && (
        <div
          className="relative mx-auto mt-7 w-full max-w-sm overflow-hidden rounded-2xl border"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={imageUrl}
              alt={
                imageAlt ??
                `تصویر غزل شمارهٔ ${number.toLocaleString("fa-IR")} حافظ`
              }
              fill
              sizes="(max-width: 640px) 90vw, 380px"
              className="object-cover"
            />
          </div>
        </div>
      )}

      {/* متن غزل */}
      <div className="mx-auto mt-7 max-w-5xl">
        {visibleCouplets.map((couplet, index) => (
          <div
            key={`${number}-${index}`}
            className="border-b px-1 py-3 last:border-b-0 sm:py-4"
            style={{ borderColor: "var(--border)" }}
          >
            <p
              dir="rtl"
              className={`${fontClassName} text-center`}
              style={{
                color: "var(--foreground)",
                fontSize: "clamp(2rem, 4.4vw, 3rem)",
                lineHeight: 1.9,
                fontWeight: 400,
                wordSpacing: "0.14em",
              }}
            >
              <span className="block">
                {couplet[0]}
              </span>

              <span className="mt-0 block">
                {couplet[1]}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* ادامهٔ غزل */}
      {hasMore && (
        <div className="mt-6 flex flex-col items-center">
          {!expanded && (
            <p
              className="mb-4 text-xs leading-7"
              style={{ color: "var(--muted)" }}
            >
              بیت‌های دیگری از این غزل باقی مانده‌اند؛
              برای خواندن ادامه، روی دکمه بزن.
            </p>
          )}

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="inline-flex min-h-12 items-center gap-3 rounded-full border px-7 py-3 text-sm font-semibold transition duration-300 hover:-translate-y-0.5"
            style={{
              color: "var(--foreground)",
              borderColor: "rgba(201,160,90,.45)",
              background: "var(--glass-bg)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,.55), 0 8px 24px rgba(35,28,46,.08)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
            }}
          >
            {expanded ? "بستن ادامهٔ غزل" : "ادامهٔ غزل"}

            <span
              aria-hidden="true"
              style={{ color: "var(--gold-text)" }}
            >
              {expanded ? "−" : "＋"}
            </span>
          </button>
        </div>
      )}

      <div
        className="mx-auto mt-8 h-px w-24"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold-text), transparent)",
        }}
      />
    </section>
  );
}
