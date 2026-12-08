"use client";

import { useState, type FormEvent } from "react";

import DreamResult from "./DreamResult";

type ApiResponse = {
  text?: string;
  error?: string;
  code?: string;
  requiredEnv?: string[];
};

const MAX_LENGTH = 500;

export default function DreamInput() {
  const [dream, setDream] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [requiredEnv, setRequiredEnv] = useState<string[]>([]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = dream.trim();

    if (!value) {
      setError("لطفاً خوابت را به‌صورت متن بنویس.");
      return;
    }

    if ([...value].length > MAX_LENGTH) {
      setError("خوابت یک‌کم طولانی است. لطفاً کوتاه‌تر (زیر ۵۰۰ حرف) بنویس.");
      return;
    }

    setStatus("loading");
    setError(null);
    setResult(null);
    setRequiredEnv([]);

    try {
      const response = await fetch("/api/tabir-khab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dream: value }),
      });

      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.text) {
        setError(data.error || "نیلوا نتوانست جواب بدهد. دوباره تلاش کن.");
        setRequiredEnv(data.requiredEnv ?? []);
        setStatus("idle");
        return;
      }

      setResult(data.text);
      setStatus("done");
    } catch {
      setError("ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کن و دوباره تلاش کن.");
      setStatus("idle");
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <form
        onSubmit={submit}
        className="rounded-3xl border p-6 sm:p-8"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
        }}
      >
        <label className="block">
          <span
            className="mb-3 block text-sm font-semibold"
            style={{ color: "var(--foreground)" }}
          >
            خوابت را بنویس
          </span>

          <textarea
            value={dream}
            onChange={(event) => setDream(event.target.value)}
            rows={5}
            maxLength={MAX_LENGTH}
            placeholder="مثلاً: دیدم توی یه خونه‌ی قدیمی بودم و از پنجره دریای آرومی دیده می‌شد…"
            className="w-full rounded-2xl border p-4 text-sm leading-8 outline-none"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          />

          <span
            className="mt-2 block text-xs"
            style={{ color: "var(--muted)" }}
          >
            {dream.length.toLocaleString("fa-IR")} از ۵۰۰ حرف
          </span>
        </label>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border p-4 text-sm leading-8"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
              color: "var(--foreground)",
            }}
          >
            <p>{error}</p>

            {requiredEnv.length > 0 && (
              <p className="mt-2 text-xs" style={{ color: "var(--muted)" }}>
                متغیرهای لازم: {requiredEnv.join(" و ")}
              </p>
            )}
          </div>
        )}

        <div className="mt-5 text-center">
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex min-h-14 items-center justify-center rounded-full px-9 py-3 text-sm font-bold text-white transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70"
            style={{
              background: "linear-gradient(135deg, var(--plum), var(--violet))",
              boxShadow: "0 10px 28px rgba(125, 58, 96, 0.24)",
            }}
          >
            {status === "loading" ? "نیلوا در حال فکر کردن است…" : "تعبیر خواب"}
          </button>
        </div>
      </form>

      {result && <DreamResult text={result} dream={dream.trim()} />}
    </div>
  );
}
