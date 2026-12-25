import type { ReactNode } from "react";

/**
 * نشانه‌های نمادین فال قهوه، چای و شمع.
 * هر شکل بر اساس نام نماد انتخاب می‌شود تا تصویر کارت با معنی آن یکی باشد.
 */

type GlyphProps = {
  name: string;
  className?: string;
  size?: number;
};

const KEYWORDS: { match: string[]; art: ReactNode }[] = [
  /*
    ---- نشانه‌های شمع که چند حالت مشابه دارند ----
    هر حالت، شکل خودش را دارد تا کارت‌های هم‌نام با یک نماد تکراری نمایش
    داده نشوند. این‌ها پیش از کلیدواژه‌های عمومی «شعله»، «دود» و «موم»
    بررسی می‌شوند.
  */
  {
    match: ["شعله بلند"],
    art: (
      <>
        <path d="M20 4c4 9 6.5 13 6.5 17.5a6.5 6.5 0 0 1-13 0C13.5 17 16 13 20 4Z" />
        <path d="M20 19c1.8 3 2.8 4.6 2.8 6.2a2.8 2.8 0 0 1-5.6 0c0-1.6 1-3.2 2.8-6.2Z" opacity="0.55" />
      </>
    ),
  },
  {
    match: ["شعله لرزان"],
    art: (
      <>
        <path d="M20 6c3 6 7 9 5 15-1.4 4.2-9 4.6-11 0-2-4.6 3-8 6-15Z" />
        <path d="M12 24c-2-2-3-4-3-6M28 24c2-2 3-4 3-6" opacity="0.55" />
      </>
    ),
  },
  {
    match: ["شعله دوشاخه"],
    art: (
      <>
        <path d="M20 26c-4 0-6-4-5-8 1-3 3-5 4-9 1 4 2 5 3 7 1-2 2-3 3-7 1 4 3 6 4 9 1 4-1 8-5 8" />
        <path d="M14 31h12" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["شعله کوتاه"],
    art: (
      <>
        <path d="M20 17c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9Z" />
        <path d="M11 26h18" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["شعله قوی"],
    art: (
      <>
        <path d="M20 8c5 7 8 11 8 16a8 8 0 0 1-16 0c0-5 3-9 8-16Z" />
        <path d="M20 22c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6Z" opacity="0.6" />
        <path d="M6 24l4 1M34 24l-4 1M8 13l4 3M32 13l-4 3" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["شعله خوابیده"],
    art: (
      <>
        <path d="M8 20c4-2 7-4 10-8 1 5 2 7 5 8 3 1 5 2 7 4-4 4-16 5-22-4Z" />
        <path d="M10 28c4 2 12 2 18 0" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["شعله رقصان"],
    art: (
      <>
        <path d="M14 14c2 4 4 6 4 9a4 4 0 0 1-8 0c0-3 2-5 4-9Z" />
        <path d="M26 18c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6Z" opacity="0.7" />
        <path d="M31 27c2 2 2.6 3 2.6 4.2a2.6 2.6 0 0 1-5.2 0c0-1.2.7-2.2 2.6-4.2Z" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["شعله دوقلو"],
    art: (
      <>
        <path d="M14 26c-3 0-4-3-3-6 1-2 2-3 3-6 1 3 2 4 2 6 1-2 2-3 3-6 1 3 2 4 3 6 1 3 0 6-3 6" />
        <path d="M8 30h26" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["دود صاف"],
    art: (
      <>
        <path d="M20 32c0-8 0-12 0-20" />
        <path d="M19 8l1-3 1 3" opacity="0.6" />
      </>
    ),
  },
  {
    match: ["دود پیچان"],
    art: (
      <>
        <path d="M20 33c-6-4 5-6 0-11s4-7 0-12c4 1 6 3 6 6 0 6-8 7-6 17Z" />
        <path d="M26 12c3 2 3 6 0 8" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["دود دولایه"],
    art: (
      <>
        <path d="M16 33c-4-5 3-8 0-13s3-6 0-10" />
        <path d="M24 33c-4-5 3-8 0-13s3-6 0-10" opacity="0.7" />
        <path d="M10 10l2 3M30 10l-2 3" opacity="0.45" />
      </>
    ),
  },
  {
    match: ["چکیدن زیاد موم"],
    art: (
      <>
        <path d="M14 10h12v13H14z" />
        <path d="M12 9h16" />
        <path d="M20 23v4M17 23v6M23 23v5" opacity="0.7" />
        <path d="M10 34h20" opacity="0.4" />
      </>
    ),
  },
  {
    match: ["موم صاف و یکدست"],
    art: (
      <>
        <path d="M13 13h14v20H13z" />
        <path d="M13 13c0-3 3-5 7-5s7 2 7 5" />
        <path d="M10 33h20" opacity="0.4" />
        <path d="M16 19h8M16 24h8" opacity="0.4" />
      </>
    ),
  },
  {
    match: ["موم سرد"],
    art: (
      <>
        <path d="M13 14h14v19H13z" />
        <path d="M20 6v5M20 18v9M15 13l5 5 5-5" opacity="0.6" />
        <path d="M7 33h12M21 33h12" opacity="0.35" />
      </>
    ),
  },
  {
    match: ["خط صاف"],
    art: (
      <>
        <path d="M6 20h28" />
        <path d="M10 15v10M30 15v10" opacity="0.35" />
      </>
    ),
  },

  /* ---- نشانه‌های تازه: پیش از کلیدواژه‌های عمومی بررسی می‌شوند ---- */
  {
    match: ["ماهی"],
    art: (
      <>
        <path d="M8 20c5-7 13-9 19-4-6 6-13 9-19 4Z" />
        <path d="M27 16l6-4-1 8 1 8-6-4" />
        <circle cx="13" cy="19" r="0.9" fill="currentColor" />
      </>
    ),
  },
  {
    match: ["تاج"],
    art: (
      <>
        <path d="M7 29h26" />
        <path d="M7 29l-1-15 8 7 6-12 6 12 8-7-1 15Z" />
        <circle cx="20" cy="26" r="1.4" fill="currentColor" />
      </>
    ),
  },
  {
    match: ["پله"],
    art: (
      <>
        <path d="M6 33h9v-9h9v-9h9" />
        <path d="M15 33v-9h9v-9" opacity="0.45" />
      </>
    ),
  },
  {
    match: ["ابر"],
    art: (
      <>
        <path d="M12 26a6 6 0 0 1 .6-11.9A8 8 0 0 1 28 15a5.5 5.5 0 0 1 .5 11Z" />
        <path d="M14 15.5c1.5-3 4-4.5 7-4.5" opacity="0.45" />
      </>
    ),
  },
  {
    match: ["سنگ"],
    art: (
      <>
        <path d="M8 28l4-13 9-5 9 8-3 10Z" />
        <path d="M12 15l5 5 4-6 4 11" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["کندو"],
    art: (
      <>
        <path d="M20 6l10 6v12l-10 6-10-6V12Z" />
        <path d="M10 18h20M20 12v24M14 9l12 18M26 9L14 27" opacity="0.35" />
        <circle cx="20" cy="18" r="2" />
      </>
    ),
  },
  {
    match: ["پروانه"],
    art: (
      <>
        <path d="M20 13v16" />
        <path d="M20 16c-2-6-8-9-12-6s0 10 5 11c-5 1-8 6-5 9s9-1 12-7Z" />
        <path d="M20 16c2-6 8-9 12-6s0 10-5 11c5 1 8 6 5 9s-9-1-12-7Z" />
        <path d="M19 10c-1-2 0-4 1-5 1 1 2 3 1 5" opacity="0.6" />
      </>
    ),
  },
  {
    match: ["هلال"],
    art: (
      <>
        <path d="M26 7a14 14 0 1 0 0 26 11 11 0 0 1 0-26Z" />
        <path d="M31 9l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z" />
      </>
    ),
  },
  {
    match: ["زنجیر"],
    art: (
      <>
        <path d="M8 27l5 5 9-9" />
        <path d="M22 13l5-5 5 5-5 5" />
        <path d="M13 27l9-9" opacity="0.55" />
        <circle cx="24" cy="15" r="5" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["خورشید"],
    art: (
      <>
        <circle cx="20" cy="20" r="7" />
        <path d="M20 5v4M20 31v4M5 20h4M31 20h4M9.5 9.5l2.8 2.8M27.7 27.7l2.8 2.8M30.5 9.5l-2.8 2.8M12.3 27.7l-2.8 2.8" />
      </>
    ),
  },
  {
    match: ["باران"],
    art: (
      <>
        <path d="M11 21a5 5 0 0 1 .5-9.9A6.5 6.5 0 0 1 24 12a4.5 4.5 0 0 1 .5 9Z" />
        <path d="M14 25l-1 4M20 25l-1 4M26 25l-1 4" />
      </>
    ),
  },
  {
    match: ["کوزه"],
    art: (
      <>
        <path d="M15 9h10l-1 5c4 2 6 5 6 9 0 5-4 8-10 8s-10-3-10-8c0-4 2-7 6-9Z" />
        <path d="M13 8h14" />
        <path d="M25 17c4 1 5 5 2 7" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["هاله"],
    art: (
      <>
        <circle cx="20" cy="20" r="13" opacity="0.3" />
        <circle cx="20" cy="20" r="8" opacity="0.55" />
        <path d="M20 14c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" />
      </>
    ),
  },
  {
    match: ["فتیله"],
    art: (
      <>
        <rect x="14" y="19" width="12" height="15" rx="3" />
        <path d="M20 19V7" />
        <path d="M20 7c2.5 3 3.5 5 3.5 6.5a3.5 3.5 0 0 1-7 0C16.5 12 17.5 10 20 7Z" />
      </>
    ),
  },
  {
    match: ["قطره"],
    art: (
      <>
        <path d="M20 6c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15Z" />
        <path d="M17 21c0 2 1 3 3 3" opacity="0.45" />
      </>
    ),
  },
  {
    match: ["شکاف"],
    art: (
      <>
        <rect x="13" y="8" width="14" height="24" rx="4" />
        <path d="M20 8l-3 8 4 3-3 5 3 8" />
      </>
    ),
  },
  {
    match: ["صبح"],
    art: (
      <>
        <path d="M6 28h28" />
        <path d="M13 28a7 7 0 0 1 14 0" />
        <path d="M20 12v4M9 17l3 3M31 17l-3 3" />
        <path d="M8 33h24" opacity="0.4" />
      </>
    ),
  },
  {
    match: ["دوقلو"],
    art: (
      <>
        <path d="M14 30c-4-5-1-8 0-12 1 3 3 4 3 6 0-5 1-8 0-12" />
        <path d="M27 30c-4-5-1-8 0-12 1 3 3 4 3 6 0-5 1-8 0-12" opacity="0.7" />
        <path d="M11 33h18" opacity="0.4" />
      </>
    ),
  },
  {
    match: ["خوابیده"],
    art: (
      <>
        <path d="M20 30c-6 0-9-4-8-9 1-4 5-6 5-12 4 4 6 8 6 12 0 3-1 5-3 6" />
        <path d="M13 33h14" opacity="0.4" />
      </>
    ),
  },
  {
    match: ["رقصان"],
    art: (
      <>
        <path d="M20 33c-6-2-8-8-5-12 2-3 1-5 0-8 4 1 6 4 6 7 3-2 3-5 1-9 6 3 8 10 5 15-2 3-4 5-7 7Z" />
      </>
    ),
  },
  {
    match: ["بی‌دود"],
    art: (
      <>
        <path d="M20 32c-5-4-6-8-4-12 1-3 1-6 0-9 5 2 7 6 7 10 0 2-1 4-2 5 3-1 4-4 3-7 4 4 4 9 0 12-1 1-2 1-4 1Z" />
        <path d="M12 33h16" opacity="0.4" />
      </>
    ),
  },
  {
    match: ["آبی"],
    art: (
      <>
        <path d="M20 8c5 6 7 10 7 14a7 7 0 0 1-14 0c0-4 2-8 7-14Z" />
        <path d="M20 16c2 2 3 4 3 6a3 3 0 0 1-6 0c0-2 1-4 3-6Z" opacity="0.5" />
      </>
    ),
  },
  {
    match: ["پرنده"],
    art: (
      <>
        <path d="M8 30c6-1 9-3 12-8 3 5 6 7 12 8" />
        <path d="M20 22c0-6 4-10 9-11-1 5-4 8-9 11Z" />
        <path d="M20 22c-1-4-4-7-9-8 1 4 4 7 9 8Z" />
        <circle cx="29" cy="11" r="0.9" fill="currentColor" />
      </>
    ),
  },
  {
    match: ["قلب"],
    art: (
      <path d="M20 33S8 26 8 18a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15Z" />
    ),
  },
  {
    match: ["راه", "مسیر"],
    art: (
      <>
        <path d="M20 34V7" />
        <path d="M14 12l6-5 6 5" />
        <path d="M10 26c3 3 6 4 10 4s7-1 10-4" />
      </>
    ),
  },
  {
    match: ["ماه"],
    art: <path d="M25 8a12 12 0 1 0 0 24 10 10 0 0 1 0-24Z" />,
  },
  {
    match: ["حلقه"],
    art: (
      <>
        <circle cx="20" cy="22" r="8" />
        <path d="M16 12l4-4 4 4-4 4-4-4Z" />
      </>
    ),
  },
  {
    match: ["کوه"],
    art: (
      <>
        <path d="M5 31l9-16 7 11 5-7 9 12H5Z" />
        <path d="M11 21l3 3 2-4" />
      </>
    ),
  },
  {
    match: ["گل"],
    art: (
      <>
        <circle cx="20" cy="17" r="3.2" />
        <path d="M20 6c3 2 4 5 4 8-3 0-6-1-8-4 1-2 2-3 4-4Z" />
        <path d="M31 17c-2 3-5 4-8 4 0-3 1-6 4-8 2 1 3 2 4 4Z" />
        <path d="M20 28c-3-2-4-5-4-8 3 0 6 1 8 4-1 2-2 3-4 4Z" />
        <path d="M9 17c2-3 5-4 8-4 0 3-1 6-4 8-2-1-3-2-4-4Z" />
        <path d="M20 28v7" />
      </>
    ),
  },
  {
    match: ["کلید"],
    art: (
      <>
        <circle cx="14" cy="14" r="6" />
        <path d="M18 18l13 13" />
        <path d="M26 26l3-3" />
        <path d="M29 29l3-3" />
      </>
    ),
  },
  {
    match: ["درخت"],
    art: (
      <>
        <path d="M20 34V18" />
        <path d="M20 20c-5 0-8-3-8-7 4 0 7 2 8 7Z" />
        <path d="M20 18c5 0 8-3 8-7-4 0-7 2-8 7Z" />
        <path d="M20 12c-3 0-5-2-5-5 3 0 5 2 5 5Z" />
      </>
    ),
  },
  {
    match: ["ستاره"],
    art: (
      <path d="M20 6l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" />
    ),
  },
  {
    match: ["نامه", "پیام"],
    art: (
      <>
        <rect x="6" y="11" width="28" height="19" rx="3" />
        <path d="M6 14l14 9 14-9" />
      </>
    ),
  },
  {
    match: ["پل"],
    art: (
      <>
        <path d="M5 26h30" />
        <path d="M5 26c4-9 11-13 15-13s11 4 15 13" />
        <path d="M13 26v-6M20 26v-11M27 26v-6" />
      </>
    ),
  },
  {
    match: ["چشم"],
    art: (
      <>
        <path d="M5 20c5-7 10-10 15-10s10 3 15 10c-5 7-10 10-15 10S10 27 5 20Z" />
        <circle cx="20" cy="20" r="4" />
      </>
    ),
  },
  {
    match: ["مار"],
    art: (
      <>
        <path d="M8 30c0-6 6-7 12-7s12-1 12-7" />
        <path d="M32 16l3-3-4-1" />
        <circle cx="33" cy="12" r="0.9" fill="currentColor" />
      </>
    ),
  },
  {
    match: ["خانه"],
    art: (
      <>
        <path d="M6 19L20 8l14 11" />
        <path d="M10 18v13h20V18" />
        <path d="M17 31v-8h6v8" />
      </>
    ),
  },
  {
    match: ["قایق"],
    art: (
      <>
        <path d="M6 25h28l-4 6H10l-4-6Z" />
        <path d="M20 25V8l9 17" />
      </>
    ),
  },
  {
    match: ["دایره"],
    art: (
      <>
        <circle cx="20" cy="20" r="12" />
        <circle cx="20" cy="20" r="5" />
      </>
    ),
  },
  {
    match: ["خط صاف", "دو خط موازی"],
    art: (
      <>
        <path d="M6 16h28" />
        <path d="M6 24h28" />
      </>
    ),
  },
  {
    match: ["نقطه"],
    art: (
      <>
        <circle cx="12" cy="14" r="1.6" fill="currentColor" />
        <circle cx="20" cy="11" r="1.3" fill="currentColor" />
        <circle cx="28" cy="15" r="1.7" fill="currentColor" />
        <circle cx="16" cy="22" r="1.5" fill="currentColor" />
        <circle cx="25" cy="23" r="1.4" fill="currentColor" />
        <circle cx="20" cy="29" r="1.6" fill="currentColor" />
      </>
    ),
  },
  {
    match: ["برگ"],
    art: (
      <>
        <path d="M32 8C18 8 8 15 8 26c10 2 20-4 24-18Z" />
        <path d="M10 31c4-8 10-13 18-17" />
      </>
    ),
  },
  {
    match: ["شعله"],
    art: (
      <path d="M20 6c5 7 8 11 8 16a8 8 0 0 1-16 0c0-3 2-6 4-9 1 3 3 4 4 7 1-5 1-9 0-14Z" />
    ),
  },
  {
    match: ["جرقه"],
    art: (
      <>
        <path d="M20 8v9M20 25v7M9 20h9M24 20h7M12 12l5 5M23 23l5 5M28 12l-5 5M17 23l-5 5" />
      </>
    ),
  },
  {
    match: ["دود"],
    art: (
      <path d="M20 32c-5-4 5-7 0-12s5-8 0-13c4 1 7 4 7 7 0 8-9 9-7 18Z" />
    ),
  },
  {
    match: ["موم"],
    art: (
      <>
        <rect x="13" y="12" width="14" height="21" rx="3" />
        <path d="M20 12V7" />
        <path d="M10 33h20" />
      </>
    ),
  },
  {
    match: ["آبی"],
    art: (
      <>
        <path d="M20 7c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13Z" />
        <path d="M20 24v9" />
      </>
    ),
  },
  {
    match: ["خاموش"],
    art: (
      <>
        <rect x="15" y="18" width="10" height="15" rx="2" />
        <path d="M20 18v-5" />
        <path d="M15 9l10 4M25 9l-10 4" />
      </>
    ),
  },
  {
    match: ["شمع"],
    art: (
      <>
        <rect x="14" y="16" width="12" height="17" rx="3" />
        <path d="M20 16v-3" />
        <path d="M20 5c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" />
      </>
    ),
  },
];

const FALLBACK = (
  <>
    <path d="M20 6l12 14-12 14L8 20 20 6Z" />
    <circle cx="20" cy="20" r="3" />
  </>
);

export default function SymbolGlyph({ name, className, size }: GlyphProps) {
  const found = KEYWORDS.find((entry) =>
    entry.match.some((keyword) => name.includes(keyword)),
  );

  return (
    <svg
      viewBox="0 0 40 40"
      {...(size ? { width: size, height: size } : {})}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {found ? found.art : FALLBACK}
    </svg>
  );
}
