type DreamResultProps = {
  text: string;
  dream: string;
};

export default function DreamResult({ text, dream }: DreamResultProps) {
  return (
    <section
      className="rounded-3xl border p-6 sm:p-8"
      aria-label="تعبیر خواب"
      aria-live="polite"
    >
      <p className="text-xs leading-7" style={{ color: "var(--muted)" }}>
        خواب تو: {dream}
      </p>

      <h2
        className="mt-4 text-lg font-bold"
        style={{ color: "var(--foreground)" }}
      >
        تعبیر نیلوا
      </h2>

      <p
        className="mt-3 whitespace-pre-line text-sm leading-9"
        style={{ color: "var(--foreground)" }}
      >
        {text}
      </p>

      <p
        className="mt-6 text-xs leading-7"
        style={{ color: "var(--muted)" }}
      >
        این تعبیر با هوش مصنوعی و بر پایه‌ی نمادهای خواب نوشته شده و جنبه‌ی
        سرگرمی و الهام دارد.
      </p>
    </section>
  );
}
