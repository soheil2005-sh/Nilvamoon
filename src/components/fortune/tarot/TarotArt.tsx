import type { ReactNode } from "react";

import type { TarotCardData } from "@/data/fortunes/tarot";

/**
 * نگاره‌های اصلی کارت‌های تاروت.
 * هر کارت نگاره‌ی نمادین خودش را دارد: ۲۲ کارت آرکانای اصلی با نماد
 * اختصاصی و ۵۶ کارت آرکانای فرعی با نمادِ دسته (عصا، جام، شمشیر، سکه)
 * و تعدادِ رتبه.
 */

type Suit = "wand" | "cup" | "sword" | "coin";
type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;

export type TarotIdentity = {
  isMajor: boolean;
  majorIndex: number | null;
  suit: Suit | null;
  rank: Rank | null;
};

const SUITS: Suit[] = ["wand", "cup", "sword", "coin"];

export const SUIT_FA: Record<Suit, string> = {
  wand: "عصا",
  cup: "جام",
  sword: "شمشیر",
  coin: "سکه",
};

export function tarotIdentity(card: TarotCardData): TarotIdentity {
  const parts = card.id.split("-");

  if (parts[0] === "major") {
    return {
      isMajor: true,
      majorIndex: Number(parts[1]) - 1,
      suit: null,
      rank: null,
    };
  }

  return {
    isMajor: false,
    majorIndex: null,
    suit: SUITS[Number(parts[1]) - 1] ?? "wand",
    rank: (Number(parts[2]) || 1) as Rank,
  };
}

const MAJOR_FA = [
  "۰",
  "۱",
  "۲",
  "۳",
  "۴",
  "۵",
  "۶",
  "۷",
  "۸",
  "۹",
  "۱۰",
  "۱۱",
  "۱۲",
  "۱۳",
  "۱۴",
  "۱۵",
  "۱۶",
  "۱۷",
  "۱۸",
  "۱۹",
  "۲۰",
  "۲۱",
];

/* ---------------- نمادهای آرکانای اصلی ---------------- */

const MAJOR_ART: ReactNode[] = [
  // ۰ دیوانه — پیکر بر لبه‌ی پرتگاه
  <>
    <path d="M34 96c-6-4-7-12-2-17 5-5 13-4 16 2 3 6 0 12-5 15" />
    <circle cx="44" cy="62" r="7" />
    <path d="M44 55c4-3 9-2 10 2-3 2-7 3-10 1" />
    <path d="M36 78l-12 8" />
    <path d="M52 78l10 6" />
    <path d="M28 108h44" />
    <path d="M22 120h56" />
    <path d="M66 60l10-4-2 10" />
    <circle cx="76" cy="52" r="4" />
  </>,
  // ۱ شعبده‌باز — بی‌نهایت و ابزارها
  <>
    <path d="M30 50c0-8 12-8 12 0s8 8 12 0 12-8 12 0-8 8-12 0-8-8-12 0-12 8-12 0Z" />
    <path d="M50 74v30" />
    <circle cx="50" cy="74" r="3" />
    <path d="M26 116h48" />
    <path d="M28 108l-6 8 10 2" />
    <circle cx="70" cy="104" r="7" />
    <circle cx="70" cy="104" r="2" />
  </>,
  // ۲ کاهن اعظم — دو ستون و طومار
  <>
    <path d="M28 34v82M72 34v82" />
    <path d="M22 34h12M66 34h12" />
    <path d="M24 116h56" />
    <path d="M40 56h20v44H40z" />
    <path d="M44 66h12M44 76h12M44 86h8" />
    <path d="M50 40v10" />
    <circle cx="50" cy="36" r="4" />
  </>,
  // ۳ امپراتریس — تاج و خوشه
  <>
    <path d="M34 40l6 10h20l6-10" />
    <path d="M36 50h28" />
    <circle cx="50" cy="34" r="5" />
    <path d="M50 56v52" />
    <path d="M50 70c-8 0-12-5-12-11 7 0 11 4 12 11Z" />
    <path d="M50 70c8 0 12-5 12-11-7 0-11 4-12 11Z" />
    <path d="M50 88c-8 0-12-5-12-11 7 0 11 4 12 11Z" />
    <path d="M50 88c8 0 12-5 12-11-7 0-11 4-12 11Z" />
  </>,
  // ۴ امپراتور — تخت و شاخ
  <>
    <path d="M32 44h36v66H32z" />
    <path d="M32 44c0-8 8-12 18-12s18 4 18 12" />
    <path d="M40 34c-4-6-4-12 0-14 3 3 4 8 4 12" />
    <path d="M60 34c4-6 4-12 0-14-3 3-4 8-4 12" />
    <circle cx="50" cy="62" r="9" />
    <path d="M50 53v18M41 62h18" />
    <path d="M24 122h52" />
  </>,
  // ۵ کاهن بزرگ — صلیب سه‌گانه و کلید
  <>
    <path d="M50 30v76" />
    <path d="M36 46h28" />
    <path d="M32 62h36" />
    <path d="M40 78h20" />
    <circle cx="50" cy="24" r="5" />
    <path d="M24 112l14-10M76 112l-14-10" />
  </>,
  // ۶ عاشقان — دو پیکر و خورشید
  <>
    <circle cx="50" cy="26" r="8" />
    <path d="M50 34v-2" />
    <path d="M42 12l3 6M58 12l-3 6M50 6v6" />
    <circle cx="32" cy="60" r="6" />
    <path d="M32 66v30" />
    <path d="M22 78h20" />
    <path d="M68 60c6 2 8 8 6 12" />
    <circle cx="70" cy="54" r="6" />
    <path d="M70 60v34" />
    <path d="M62 76h16" />
    <path d="M26 108h48" />
  </>,
  // ۷ ارابه — گردونه و دو نگهبان
  <>
    <path d="M28 44h44v34H28z" />
    <path d="M28 44c0-10 10-14 22-14s22 4 22 14" />
    <path d="M50 30v14" />
    <circle cx="50" cy="66" r="8" />
    <path d="M42 104h16" />
    <circle cx="34" cy="112" r="9" />
    <circle cx="66" cy="112" r="9" />
    <path d="M34 103v-6M66 103v-6" />
    <path d="M50 78v20" />
  </>,
  // ۸ قدرت — شیر و بی‌نهایت
  <>
    <path d="M26 60c0-10 10-16 24-16s24 6 24 16-8 18-24 18-24-8-24-18Z" />
    <circle cx="42" cy="58" r="2.2" fill="currentColor" />
    <circle cx="58" cy="58" r="2.2" fill="currentColor" />
    <path d="M50 70c-3 2-6 2-8 0M50 70c3 2 6 2 8 0" />
    <path d="M30 78c-4 6-4 12 0 16M70 78c4 6 4 12 0 16" />
    <path d="M40 34c0-6 10-6 10 0s6 6 10 0 10-6 10 0-6 6-10 0-10-6-10 0-10 6-10 0Z" />
    <path d="M22 100h56" />
  </>,
  // ۹ گوشه‌نشین — فانوس و عصا
  <>
    <path d="M50 94c0-14 6-18 6-30 0-10-12-10-12 0" />
    <path d="M50 94v22" />
    <path d="M30 56h16v16H30z" />
    <path d="M38 48v8M32 72l-4 6M44 72l4 6" />
    <circle cx="38" cy="64" r="4" />
    <path d="M24 30l16 10 16-10 16 10" />
    <path d="M22 122h56" />
  </>,
  // ۱۰ چرخ سرنوشت — چرخ و ستاره
  <>
    <circle cx="50" cy="66" r="26" />
    <circle cx="50" cy="66" r="8" />
    <path d="M50 40v-6M50 92v6M24 66h-6M76 66h6M31 47l-4-4M69 85l4 4M69 47l4-4M31 85l-4 4" />
    <path d="M40 30c4-6 16-6 20 0" />
    <path d="M28 108h44" />
  </>,
  // ۱۱ عدالت — ترازو و شمشیر
  <>
    <path d="M50 34v70" />
    <path d="M34 46h32" />
    <path d="M34 46l-8 14h16z" />
    <path d="M66 46l-8 14h16z" />
    <path d="M38 34h24" />
    <path d="M30 112h40" />
    <circle cx="50" cy="26" r="4" />
  </>,
  // ۱۲ مرد آویزان — پیکر وارونه
  <>
    <path d="M24 30h52" />
    <path d="M50 30v52" />
    <circle cx="50" cy="90" r="7" />
    <path d="M50 97v14" />
    <path d="M50 102l-14 10M50 102l14 10" />
    <path d="M50 66l-8 8" />
    <path d="M50 66l8-8" />
    <path d="M20 116h60" />
  </>,
  // ۱۳ مرگ — داس، گل و خورشید
  <>
    <path d="M34 108L66 30" />
    <path d="M60 26c10 2 16 10 14 20-8-2-14-8-14-20Z" />
    <path d="M28 96c6 4 10 10 10 18" />
    <path d="M24 50c4-4 10-4 14 0s10 4 14 0" />
    <path d="M30 62v14M34 56v10" />
    <circle cx="78" cy="52" r="8" />
  </>,
  // ۱۴ اعتدال — دو جام و بال
  <>
    <path d="M28 46h20l-10 14z" />
    <path d="M52 78h20l-10 14z" />
    <path d="M38 60v10c0 8 6 8 8 2" />
    <path d="M62 78V66c0-8-6-8-8-2" />
    <path d="M50 34c8 8 8 20 0 28" />
    <path d="M50 100v14" />
    <path d="M22 118h56" />
  </>,
  // ۱۵ شیطان — شاخ و زنجیر
  <>
    <path d="M26 40c4-8 16-8 20 0" />
    <path d="M74 40c-4-8-16-8-20 0" />
    <circle cx="50" cy="58" r="16" />
    <path d="M40 54l4 4M60 54l-4 4" />
    <path d="M44 68h12" />
    <path d="M34 80l-8 8M66 80l8 8" />
    <circle cx="28" cy="94" r="5" />
    <circle cx="72" cy="94" r="5" />
    <path d="M33 94h34" />
    <path d="M26 118h48" />
  </>,
  // ۱۶ برج — برج و صاعقه
  <>
    <path d="M32 118V54l18-16 18 16v64" />
    <path d="M32 82h36" />
    <path d="M68 30l-8 10-6-6" />
    <path d="M56 20l-6 14" />
    <path d="M26 118h48" />
    <path d="M44 100h12v18H44z" />
  </>,
  // ۱۷ ستاره — ستاره‌ی هشت‌پر و دو کوزه
  <>
    <path d="M50 18l5 18 18 5-18 5-5 18-5-18-18-5 18-5 5-18Z" />
    <circle cx="50" cy="41" r="4" />
    <path d="M30 84c0-6 4-10 4-10s4 4 4 10-4 8-4 8-4-2-4-8Z" />
    <path d="M62 84c0-6 4-10 4-10s4 4 4 10-4 8-4 8-4-2-4-8Z" />
    <path d="M34 92v26M66 92v26" />
    <path d="M22 118h56" />
  </>,
  // ۱۸ ماه — هلال و دو برج
  <>
    <path d="M60 20a22 22 0 1 0 0 42 18 18 0 0 1 0-42Z" />
    <path d="M26 96V68l8-6 8 6v28" />
    <path d="M58 96V72l8-6 8 6v24" />
    <path d="M22 106h56" />
    <path d="M38 86h6M66 86h6" />
    <path d="M50 112l-3 6M50 112l3 6" />
  </>,
  // ۱۹ خورشید — خورشید و کودک
  <>
    <circle cx="50" cy="44" r="16" />
    <path d="M50 18v-8M50 78v-6M24 44h-8M84 44h-8M32 26l-6-6M68 62l6 6M68 26l6-6M32 62l-6 6" />
    <path d="M46 40c0-3 8-3 8 0M50 48c2 2 4 2 6 0" />
    <path d="M30 96h40" />
    <path d="M50 78v18" />
    <path d="M38 114h24" />
  </>,
  // ۲۰ رستاخیز — شیپور و برخاستن
  <>
    <path d="M28 52l28-12v24L28 52Z" />
    <path d="M56 44c10 0 16 6 16 14s-6 14-16 14" />
    <path d="M28 52l-6-6M28 52l-6 6" />
    <path d="M40 64v46" />
    <path d="M54 76v34" />
    <circle cx="40" cy="70" r="5" />
    <circle cx="54" cy="82" r="5" />
    <path d="M20 120h60" />
  </>,
  // ۲۱ جهان — حلقه‌ی برگ و رقصنده
  <>
    <ellipse cx="50" cy="66" rx="26" ry="34" />
    <path d="M50 32v68M24 66h52" />
    <circle cx="50" cy="54" r="7" />
    <path d="M50 61v18M43 68l14 6M57 68l-14 6M50 79l-6 12M50 79l6 12" />
    <path d="M28 34l-6-6M72 34l6-6M28 98l-6 6M72 98l6 6" />
  </>,
];

/* ---------------- آرکانای فرعی ---------------- */

const SUIT_ART: Record<Suit, (props: { scale?: number }) => ReactNode> = {
  wand: ({ scale = 1 }) => (
    <g transform={`scale(${scale})`}>
      <path d="M0 20V6" />
      <path d="M0 7c-4-3-3-9 1-10 3 4 2 8-1 10Z" />
      <path d="M0 13l-4-3M0 16l4-3" />
    </g>
  ),
  cup: ({ scale = 1 }) => (
    <g transform={`scale(${scale})`}>
      <path d="M-6 0h12v6a6 6 0 0 1-12 0Z" />
      <path d="M-2 12v4M-5 16h10" />
    </g>
  ),
  sword: ({ scale = 1 }) => (
    <g transform={`scale(${scale})`}>
      <path d="M0 22V2M-4 8h8" />
      <path d="M-2 22h4" />
      <path d="M0 2l2 4-2 2-2-2 2-4Z" />
    </g>
  ),
  coin: ({ scale = 1 }) => (
    <g transform={`scale(${scale})`}>
      <circle cx="0" cy="10" r="7" />
      <circle cx="0" cy="10" r="3" />
    </g>
  ),
};

const PIP_LAYOUT: Record<number, [number, number][]> = {
  1: [[50, 72]],
  2: [
    [50, 52],
    [50, 92],
  ],
  3: [
    [50, 44],
    [34, 92],
    [66, 92],
  ],
  4: [
    [36, 50],
    [64, 50],
    [36, 94],
    [64, 94],
  ],
  5: [
    [36, 46],
    [64, 46],
    [50, 72],
    [36, 98],
    [64, 98],
  ],
  6: [
    [34, 44],
    [66, 44],
    [34, 70],
    [66, 70],
    [34, 96],
    [66, 96],
  ],
  7: [
    [34, 38],
    [66, 38],
    [50, 58],
    [34, 78],
    [66, 78],
    [34, 102],
    [66, 102],
  ],
  8: [
    [32, 40],
    [50, 40],
    [68, 40],
    [32, 70],
    [68, 70],
    [32, 100],
    [50, 100],
    [68, 100],
  ],
  9: [
    [32, 38],
    [50, 38],
    [68, 38],
    [32, 66],
    [50, 66],
    [68, 66],
    [32, 94],
    [50, 94],
    [68, 94],
  ],
  10: [
    [32, 34],
    [50, 34],
    [68, 34],
    [32, 60],
    [50, 60],
    [68, 60],
    [32, 86],
    [50, 86],
    [68, 86],
    [50, 108],
  ],
};

const pipScale = [1, 1.15, 1, 0.9, 0.85, 0.8, 0.78, 0.72, 0.7, 0.66, 0.6, 0.6, 0.6, 0.6];

function MinorArt({ suit, rank }: { suit: Suit; rank: Rank }) {
  const Emblem = SUIT_ART[suit];

  if (rank <= 10) {
    const pips = PIP_LAYOUT[rank] ?? [];
    const scale = pipScale[rank - 1];

    return (
      <g transform="translate(0 4)">
        {pips.map(([x, y], index) => (
          <g key={index} transform={`translate(${x} ${y})`}>
            {Emblem({ scale })}
          </g>
        ))}
      </g>
    );
  }

  const courtMark: Record<number, ReactNode> = {
    11: <path d="M-9 0h18l5 9-14 9-14-9 5-9Z" />,
    12: <path d="M-13 0h26v20h-26zM-13 0c0-7 11-9 13-9s13 2 13 9" />,
    13: <path d="M0-12l9 9-9 9-9-9 9-9Z" />,
    14: <path d="M-11-9h22v11h-22zM-6 2v12M6 2v12" />,
  };

  return (
    <g transform="translate(0 4)">
      <g transform="translate(50 28)">{Emblem({ scale: 1 })}</g>
      <circle cx="50" cy="72" r="11" />
      <path d="M50 83v20M43 90h14M50 103l-6 12M50 103l6 12" />
      <g transform="translate(50 58)">{courtMark[rank]}</g>
      <path d="M28 120h44" />
    </g>
  );
}

export default function TarotArt({ card }: { card: TarotCardData }) {
  const identity = tarotIdentity(card);
  const art = identity.isMajor
    ? MAJOR_ART[identity.majorIndex ?? 0]
    : <MinorArt suit={identity.suit ?? "wand"} rank={identity.rank ?? 1} />;

  return (
    <svg
      viewBox="0 0 100 130"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="fe-tarot__art"
      aria-hidden="true"
      focusable="false"
    >
      {art}
    </svg>
  );
}

export function tarotRankLabel(card: TarotCardData): string {
  const identity = tarotIdentity(card);

  if (identity.isMajor) {
    return MAJOR_FA[identity.majorIndex ?? 0];
  }

  const rank = identity.rank ?? 1;
  const fa = ["", "آس", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه", "ده", "سرباز", "شوالیه", "ملکه", "پادشاه"];

  return fa[rank] ?? "";
}

export function tarotSuitLabel(card: TarotCardData): string {
  const identity = tarotIdentity(card);
  return identity.isMajor ? "آرکانای اصلی" : `آرکانای فرعی · ${SUIT_FA[identity.suit ?? "wand"]}`;
}
