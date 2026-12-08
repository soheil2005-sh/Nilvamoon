"use client";

import { useState, type FormEvent } from "react";

import {
  calculateLove,
  cleanName,
  similarNames,
  type LoveResult,
} from "@/data/fortunes/love";

type Gender = "f" | "m";

const MAX_NAME = 30;

const SECTIONS: {
  key: "love" | "harmony" | "marriage" | "passion";
  textKey: "loveText" | "harmonyText" | "marriageText" | "passionText";
  label: string;
  note: string;
}[] = [
  {
    key: "love",
    textKey: "loveText",
    label: "عشق و عاطفه",
    note: "گرمی احساس و کشش قلبی",
  },
  {
    key: "harmony",
    textKey: "harmonyText",
    label: "تفاهم",
    note: "هم‌زبانی و درک متقابل",
  },
  {
    key: "marriage",
    textKey: "marriageText",
    label: "شانس ازدواج",
    note: "مسیر رسمی و تعهد",
  },
  {
    key: "passion",
    textKey: "passionText",
    label: "شور و هیجان",
    note: "انرژی و تازگی رابطه",
  },
];

export default function LoveReading() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [gender1, setGender1] = useState<Gender>("f");
  const [gender2, setGender2] = useState<Gender>("m");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LoveResult | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const first = cleanName(name1);
    const second = cleanName(name2);

    if (!first || !second || first.length > MAX_NAME || second.length > MAX_NAME) {
      setError("لطفاً فقط یک اسم کوتاه (حداکثر ۳۰ حرف) بنویس.");
      return;
    }

    if (similarNames(first, second)) {
      setError(
        "این اسم با اسم اول یکسان است یا خیلی شبیهش است. برای فال عشق، اسم یک نفر دیگر را بنویس.",
      );
      return;
    }

    if (gender1 === gender2) {
      setError(
        "فال عشق این بخش برای دو نفر با جنسیت متفاوت (خانم و آقا) طراحی شده است. اگر اشتباه انتخاب کردی، دوباره شروع کن.",
      );
      return;
    }

    setError(null);
    setResult(calculateLove(first, second));
  }

  function reset() {
    setResult(null);
    setError(null);
    setName1("");
    setName2("");
    setGender1("f");
    setGender2("m");
  }

  const inputStyle = {
    background: "var(--surface)",
    borderColor: "var(--border)",
    color: "var(--foreground)",
  } as const;

  return (
    <section id="love-fortune" className="fe scroll-mt-24" data-variant="love">
      <div className="fe-panel">
        <div className="fe-panel__head">
          <span className="fe-kicker">حساب ابجد</span>
          <h2 className="fe-title">اسم دو نفر را بنویس</h2>
          <p className="fe-lead">
            اسم کوچک هر دو نفر را وارد کن تا هماهنگی کلی، عاطفه، تفاهم، شانس
            ازدواج و شور رابطه بر پایهٔ حساب ابجد سنجیده شود.
          </p>
        </div>

        <div className="fe-body">
          <form onSubmit={submit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span
                  className="mb-2 block text-xs font-semibold"
                  style={{ color: "var(--fe-gold)" }}
                >
                  نفر اول (مثلاً خودت)
                </span>
                <input
                  type="text"
                  value={name1}
                  onChange={(event) => setName1(event.target.value)}
                  maxLength={MAX_NAME}
                  autoComplete="off"
                  className="min-h-12 w-full rounded-2xl border px-4 py-2 text-sm outline-none transition focus-visible:ring-2"
                  style={inputStyle}
                  placeholder="اسم نفر اول"
                />
                <span className="mt-2 block text-xs" style={{ color: "var(--muted)" }}>
                  جنسیت
                </span>
                <select
                  value={gender1}
                  onChange={(event) => setGender1(event.target.value as Gender)}
                  className="mt-1 min-h-12 w-full rounded-2xl border px-4 py-2 text-sm"
                  style={inputStyle}
                >
                  <option value="f">خانم</option>
                  <option value="m">آقا</option>
                </select>
              </label>

              <label className="block">
                <span
                  className="mb-2 block text-xs font-semibold"
                  style={{ color: "var(--fe-gold)" }}
                >
                  نفر دوم
                </span>
                <input
                  type="text"
                  value={name2}
                  onChange={(event) => setName2(event.target.value)}
                  maxLength={MAX_NAME}
                  autoComplete="off"
                  className="min-h-12 w-full rounded-2xl border px-4 py-2 text-sm outline-none transition focus-visible:ring-2"
                  style={inputStyle}
                  placeholder="اسم نفر دوم"
                />
                <span className="mt-2 block text-xs" style={{ color: "var(--muted)" }}>
                  جنسیت
                </span>
                <select
                  value={gender2}
                  onChange={(event) => setGender2(event.target.value as Gender)}
                  className="mt-1 min-h-12 w-full rounded-2xl border px-4 py-2 text-sm"
                  style={inputStyle}
                >
                  <option value="f">خانم</option>
                  <option value="m">آقا</option>
                </select>
              </label>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-2xl border p-4 text-sm leading-8"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--surface)",
                  color: "var(--foreground)",
                }}
              >
                {error}
              </p>
            )}

            <div className="fe-actions">
              <button type="submit" className="fe-btn fe-btn--primary">
                <span aria-hidden="true">♥</span>
                گرفتن فال عشق
              </button>

              {result && (
                <button type="button" onClick={reset} className="fe-btn fe-btn--ghost">
                  شروع دوباره
                </button>
              )}
            </div>
          </form>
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
            <span className="fe-kicker">نتیجهٔ فال عشق</span>
            <h2 className="fe-title">
              {result.name1} <span aria-hidden="true">♥</span> {result.name2}
            </h2>
            <p className="fe-lead">
              حساب ابجد: {result.abjad1} و {result.abjad2}
            </p>
          </div>

          <div className="fe-body">
            <div
              className="flex flex-col items-center gap-2 text-center"
              style={{
                padding: "1.1rem 1rem",
                borderRadius: "1.25rem",
                border: "1px solid var(--fe-chip-line)",
                background: "rgba(var(--fe-halo), 0.1)",
              }}
            >
              <span
                style={{
                  color: "var(--fe-accent)",
                  fontSize: "clamp(2rem, 6vw, 2.8rem)",
                  fontWeight: 800,
                  lineHeight: 1.3,
                }}
              >
                {result.total.toLocaleString("fa-IR")}٪
              </span>
              <span style={{ color: "var(--fe-muted)", fontSize: "0.78rem" }}>
                هماهنگی کلی
              </span>
              <p
                style={{
                  color: "var(--fe-ink)",
                  fontSize: "0.86rem",
                  lineHeight: 2.1,
                  maxWidth: "30rem",
                }}
              >
                {result.verdict}
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {SECTIONS.map((section) => {
                const value = result[section.key];

                return (
                  <div key={section.key} className="fe-meter">
                    <div className="fe-meter__head">
                      <span>
                        {section.label}
                        <span
                          style={{
                            color: "var(--fe-muted)",
                            fontWeight: 400,
                            fontSize: "0.7rem",
                            marginInlineStart: "0.4rem",
                          }}
                        >
                          {section.note}
                        </span>
                      </span>
                      <span className="fe-meter__value">
                        {value.toLocaleString("fa-IR")}٪
                      </span>
                    </div>

                    <div
                      className="fe-meter__track"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <div
                        className="fe-meter__fill"
                        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
                      />
                    </div>

                    <p className="fe-result__text">{result[section.textKey]}</p>
                  </div>
                );
              })}
            </div>

            <p className="fe-note">
              این فال بر اساس حساب ابجد اسم‌هاست و جنبهٔ سرگرمی دارد؛ سرنوشت
              رابطه‌ی شما به خودتان بستگی دارد.
            </p>

            <div className="fe-actions">
              <button type="button" onClick={reset} className="fe-btn fe-btn--ghost">
                فال عشق جدید
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
