import type { HafezInterpretation as HafezInterpretationData } from "@/data/hafez/types";

type HafezInterpretationProps = {
  interpretation: HafezInterpretationData;
};

const PARTS = [
  {
    key: "message",
    label: "برداشت کلی از غزل",
    number: "۰۱",
    hint: "پیام اصلی شعر",
  },
  {
    key: "intention",
    label: "تعبیر فال و ارتباط با نیت تو",
    number: "۰۲",
    hint: "غزل در کنار نیت تو",
  },
  {
    key: "emotion",
    label: "حال‌وهوای عاطفی فال",
    number: "۰۳",
    hint: "احساسی که در شعر جریان دارد",
  },
  {
    key: "guidance",
    label: "نتیجه و راهنمایی فال",
    number: "۰۴",
    hint: "نکته‌ای برای فکر کردن",
  },
] as const;

export default function HafezInterpretation({
  interpretation,
}: HafezInterpretationProps) {
  return (
    <section
      className="relative overflow-hidden rounded-[1.8rem] border p-5 sm:p-9"
      style={{
        background: "var(--surface)",
        borderColor: "var(--glass-border)",
        boxShadow: "var(--glass-shadow)",
      }}
      aria-labelledby="hafez-interpretation-title"
    >
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--rose)" }}
        aria-hidden="true"
      />

      <div className="relative mb-7 text-center sm:text-right">
        <p
          className="text-xs font-semibold tracking-[.12em]"
          style={{ color: "var(--gold-text)" }}
        >
          خوانش فال تو
        </p>

        <h2
          id="hafez-interpretation-title"
          className="mt-2 text-xl font-bold leading-relaxed sm:text-2xl"
          style={{ color: "var(--foreground)" }}
        >
          تعبیر و تفسیر فال حافظ
        </h2>

        <p
          className="mt-3 text-sm leading-8"
          style={{ color: "var(--muted)" }}
        >
          حالا که غزل را خواندی، می‌توانی برداشت کلی شعر، ارتباطش با
          نیتی که در دل داشتی و نکته‌هایی را که برای فکر کردن پیش
          رویت می‌گذارد دنبال کنی.
        </p>
      </div>

      <div className="relative space-y-3 sm:space-y-4">
        {PARTS.map((part, index) => (
          <article
            key={part.key}
            className="relative overflow-hidden rounded-2xl border p-4 sm:p-6"
            style={{
              background: "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
            }}
          >
            <div className="mb-3 flex items-start gap-3 sm:gap-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-xs font-semibold"
                style={{
                  color: "var(--gold-text)",
                  borderColor: "rgba(201,160,90,0.28)",
                  background: "rgba(201,160,90,0.10)",
                }}
              >
                {part.number}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className="text-[10px] sm:text-xs"
                  style={{ color: "var(--gold-text)" }}
                >
                  {part.hint}
                </p>

                <h3
                  className="mt-1 text-sm font-bold leading-7 sm:text-base"
                  style={{ color: "var(--foreground)" }}
                >
                  {part.label}
                </h3>
              </div>

              {index === 0 && (
                <span
                  className="mt-1 text-lg"
                  style={{ color: "var(--gold-text)" }}
                  aria-hidden="true"
                >
                  ✧
                </span>
              )}
            </div>

            <p
              className="pr-0 text-sm leading-9 sm:pr-[3.25rem] sm:text-[15px] sm:leading-10"
              style={{ color: "var(--muted)" }}
            >
              {interpretation[part.key]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}