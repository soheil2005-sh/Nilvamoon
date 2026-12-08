"use client";

import { useState } from "react";

import {
  ISTIKHARA_DISCLAIMER,
  ISTIKHARA_VERDICTS,
  istikharaEntries,
  type IstikharaEntry,
} from "@/data/fortunes/istikhara";

function OpenBookArt() {
  return (
    <svg
      viewBox="0 0 200 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fe-vessel__art"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M100 36c-14-10-32-13-56-11v82c24-2 42 1 56 11 14-10 32-13 56-11V25c-24-2-42 1-56 11Z" />
      <path d="M100 36v82" />
      <path d="M60 48c10-1 18 1 24 5M60 64c10-1 18 1 24 5M60 80c10-1 18 1 24 5" opacity="0.5" />
      <path d="M116 53c6-4 14-6 24-5M116 69c6-4 14-6 24-5M116 85c6-4 14-6 24-5" opacity="0.5" />
      <path d="M100 20l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z" />
    </svg>
  );
}

export default function IstikharaResult() {
  const [result, setResult] = useState<IstikharaEntry | null>(null);

  function draw() {
    let index = Math.floor(Math.random() * istikharaEntries.length);

    // مثل ربات، تا جای ممکن نتیجه‌ی قبلی تکرار نشود.
    if (
      result &&
      istikharaEntries.length > 1 &&
      istikharaEntries[index] === result
    ) {
      index = (index + 1) % istikharaEntries.length;
    }

    setResult(istikharaEntries[index]);
  }

  return (
    <section
      id="istikhara"
      className="fe scroll-mt-24"
      data-variant="istikhara"
      aria-label="استخاره"
    >
      <div className="fe-panel">
        <div className="fe-panel__head">
          <span className="fe-kicker">طلب خیر</span>
          <h2 className="fe-title">آماده‌ی استخاره هستی؟</h2>
          <p className="fe-lead">
            نیتت را در دل مرور کن و دکمه زیر را بزن. یکی از آیات مجموعهٔ
            استخارهٔ نمادین همراه با ترجمه، سوره، نتیجه و تفسیر نمایش داده
            می‌شود.
          </p>
        </div>

        <div className="fe-body">
          <div className="fe-vessel">
            <OpenBookArt />
            <p className="fe-vessel__hint">
              {result
                ? "آیه گشوده شد؛ با آرامش بخوان و تأمل کن."
                : "قرآن را بگشا و آیات را با نیت خودت بخوان."}
            </p>
          </div>

          <div className="fe-actions">
            <button type="button" onClick={draw} className="fe-btn fe-btn--primary">
              <span aria-hidden="true">✦</span>
              {result ? "استخاره برای موضوع دیگر" : "گرفتن استخاره"}
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div
          className="fe-panel fe-rise"
          style={{ marginTop: "1.75rem" }}
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="fe-panel__head">
            <span className="fe-kicker">{result.source}</span>
            <h2 className="fe-title">آیه‌ی استخاره‌ی تو</h2>
          </div>

          <div className="fe-body">
            <p className="fe-quote">{result.verse}</p>

            <div
              className="mt-5"
              style={{
                borderRadius: "1.2rem",
                border: "1px solid var(--fe-chip-line)",
                background: "var(--fe-chip)",
                padding: "1rem 1.1rem",
              }}
            >
              <p
                style={{
                  color: "var(--fe-muted)",
                  fontSize: "0.84rem",
                  lineHeight: 2.2,
                }}
              >
                <strong style={{ color: "var(--fe-ink)" }}>ترجمه: </strong>
                {result.translation}
              </p>
            </div>

            <div
              className="mt-5"
              style={{
                borderRadius: "1.2rem",
                border: "1px solid rgba(var(--fe-halo), 0.28)",
                background: "rgba(var(--fe-halo), 0.1)",
                padding: "1.1rem",
              }}
            >
              <h3
                style={{
                  color: "var(--fe-ink)",
                  fontSize: "1rem",
                  fontWeight: 700,
                  lineHeight: 1.8,
                }}
              >
                <span aria-hidden="true">
                  {ISTIKHARA_VERDICTS[result.kind].icon}{" "}
                </span>
                نتیجه: {ISTIKHARA_VERDICTS[result.kind].title}
              </h3>

              <p
                className="mt-2"
                style={{
                  color: "var(--fe-muted)",
                  fontSize: "0.82rem",
                  lineHeight: 2.1,
                }}
              >
                {ISTIKHARA_VERDICTS[result.kind].description}
              </p>

              <p
                className="mt-4"
                style={{
                  color: "var(--fe-ink)",
                  fontSize: "0.86rem",
                  lineHeight: 2.2,
                }}
              >
                <strong>تفسیر: </strong>
                {result.interpretation}
              </p>
            </div>

            <p className="fe-note">{ISTIKHARA_DISCLAIMER}</p>
          </div>
        </div>
      )}
    </section>
  );
}
