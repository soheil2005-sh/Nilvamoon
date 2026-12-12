import Image from "next/image";
import type { CSSProperties, ReactElement } from "react";

type FeaturedKind = "hafez" | "tarot" | "coffee" | "istikhara";
type MiniKind = "candle" | "tea" | "love" | "daily" | "birth";

/* هر کارت به صفحه‌ی اختصاصی خودش در سایت لینک شده است. */

/* مسیر همه‌ی عکس‌ها: public/images/experiences/ */
const IMG = {
  hafez: "/images/experiences/hafez.jpg",
  tarot: "/images/experiences/tarot.jpg",
  coffee: "/images/experiences/coffee.jpg",
  istikhara: "/images/experiences/istikhara.jpg",
  dream: "/images/experiences/dream.jpg",
  daily: "/images/experiences/daily.jpg",
  love: "/images/experiences/love.jpg",
  birth: "/images/experiences/birth.jpg",
  candle: "/images/experiences/candle.jpg",
  tea: "/images/experiences/tea.jpg",
} as const;

const COVER: CSSProperties = { objectFit: "cover", objectPosition: "50% 50%" };
const COVER_TOP: CSSProperties = { objectFit: "cover", objectPosition: "50% 28%" };
const BOX_DREAM: CSSProperties = { position: "relative", minHeight: 400 };
const BOX_MINI: CSSProperties = { position: "relative", minHeight: 230 };
const MEDIA_MINI: CSSProperties = { position: "absolute", inset: 0 };

/* ---------- داده‌ی کارت‌های اصلی ---------- */

const featured: {
  id: string;
  kind: FeaturedKind;
  href: string;
  image: string;
  alt: string;
  note: string;
  title: string;
  description: string;
  steps: string[];
  cta: string;
}[] = [
  {
    id: "hafez",
    kind: "hafez",
    href: "/fal/hafez",
    image: IMG.hafez,
    alt: "فال حافظ آنلاین",
    note: "یک غزل، چند لایه معنا",
    title: "فال حافظ آنلاین",
    description:
      "فال حافظ از دیرینه‌ترین سنت‌های ادبی ایران است. در دلت نیت کن و به آرزوی قلبی‌ات فکر کن، سپس روی دکمه بزن و تحلیل و تفسیر فال حافظ را به‌صورت آنلاین ببین. با فال حافظ آنلاین می‌توانی نشانه‌هایی از آینده‌ات داشته باشی.",
    steps: ["نیت", "غزل", "تفسیر"],
    cta: "شروع فال حافظ",
  },
  {
    id: "tarot",
    kind: "tarot",
    href: "/fal/tarot",
    image: IMG.tarot,
    alt: "فال تاروت آنلاین",
    note: "هر کارت، نشانه‌ای از زندگی تو",
    title: "فال تاروت آنلاین",
    description:
      "تاروت مجموعه‌ای از کارت‌ها و نمادهای جالبی است که سال‌هاست مورد توجه بسیاری از افراد قرار گرفته است. با انتخاب کارت‌ها می‌توانی فال تاروت آنلاین را تجربه کنی و پیام‌ها را از زمان‌های مختلف ببینی.",
    steps: ["نماد", "احساس", "پیشگویی"],
    cta: "شروع فال تاروت",
  },
  {
    id: "coffee",
    kind: "coffee",
    href: "/fal/coffee",
    image: IMG.coffee,
    alt: "فال قهوه آنلاین",
    note: "تفسیر فنجان قهوه‌ات، نیت تو",
    title: "فال قهوه آنلاین",
    description:
      "فال قهوه از نقش‌های به‌جامانده در انتهای فنجان، پس از نوشیدن قهوه، الهام گرفته است. در نیلوا‌مون فال قهوه‌ی آنلاین با کارت‌هایی که انتخاب می‌کنی انجام می‌شود: نیت کن، کارت‌ها را انتخاب کن و تفسیر را ببین. فال قهوه برای موضوع‌هایی مناسب است که دوست داری از چند زاویه به آن نگاه کنی.",
    steps: ["نیت", "چیدمان", "فنجان"],
    cta: "شروع فال قهوه",
  },
  {
    id: "istikhara",
    kind: "istikhara",
    href: "/fal/istikhara",
    image: IMG.istikhara,
    alt: "استخاره با قرآن آنلاین",
    note: "آرامش الهی در لحظه‌ی تردید",
    title: "استخاره با قرآن آنلاین",
    description:
      "استخاره با قرآن برای بسیاری از ایرانیان راهی آشنا برای آرام کردن دل هنگام تردید میان دو انتخاب است. در نیلوا‌مون، آیات قرآن همراه با ترجمه و مفهوم آن‌ها ارائه می‌شود تا با احترام و آرامش بخوانی و درباره‌ی تصمیمت با کمک قرآن فکر کنی.",
    steps: ["نیت", "آیات", "تأمل"],
    cta: "شروع استخاره",
  },
];

/* ---------- داده‌ی فال‌های کوچک ---------- */

const minis: {
  id: string;
  kind: MiniKind;
  href: string;
  image: string;
  alt: string;
  title: string;
  description: string;
}[] = [
  {
    id: "daily",
    kind: "daily",
    href: "/fal/daily",
    image: IMG.daily,
    alt: "فال روزانه آنلاین",
    title: "فال روزانه",
    description:
      "فال روزانه آنلاین برای هر ماه تولد و انرژی سیارات، پیام امروزت را ببین.",
  },
  {
    id: "love",
    kind: "love",
    href: "/fal/love",
    image: IMG.love,
    alt: "فال عشق آنلاین",
    title: "فال عشق",
    description:
      "فال عشق برای فهمیدن لایه‌های پنهان رابطه است؛ اینکه آیا شریک احساسی‌ام مرا دوست دارد؟",
  },
  {
    id: "birth",
    kind: "birth",
    href: "/fal/birth-month",
    image: IMG.birth,
    alt: "فال ماه تولد",
    title: "فال ماه تولد",
    description:
      "فال ماه تولد تو با نمادها و انرژی ستاره‌ها و سیارات. ببین ماه تولدت چه پیامی برای گفتن دارد.",
  },
  {
    id: "candle",
    kind: "candle",
    href: "/fal/candle",
    image: IMG.candle,
    alt: "فال شمع آنلاین",
    title: "فال شمع",
    description:
      "نیت کن و از بین کارت‌ها، شمع دلخواهت را انتخاب کن. می‌توانی فال شمع آنلاین را با تفسیرش اینجا تجربه کنی.",
  },
  {
    id: "tea",
    kind: "tea",
    href: "/fal/tea",
    image: IMG.tea,
    alt: "فال چای آنلاین",
    title: "فال چای آنلاین",
    description:
      "شکل و نقش برگ‌ها و تفاله‌های ته فنجان چای‌ات پیام‌های جالبی دارند. با نیت و آرزویت، به پیام‌های پنهانی که فنجان چایت می‌گوید می‌رسی!",
  },
];

/* ---------- آیکون‌ها ---------- */

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  focusable: false,
  "aria-hidden": true,
};

function BookIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M12 6.5C10 5 7.5 4.5 4 4.8v13.4c3.5-.3 6 .2 8 1.7 2-1.5 4.5-2 8-1.7V4.8c-3.5-.3-6 .2-8 1.7z" />
      <path d="M12 6.5v13.4" />
    </svg>
  );
}

function CardStarIcon() {
  return (
    <svg {...ICON_PROPS}>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M12 8l1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 14.2l-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" />
    </svg>
  );
}

function CupIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M9 3.5c-.8 1.2.8 2 0 3.3M13 3.5c-.8 1.2.8 2 0 3.3" />
    </svg>
  );
}

function QuranIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M3 7c2.5-1.5 6-1.5 9 .3 3-1.8 6.5-1.8 9-.3v11c-2.5-1.5-6-1.5-9 .3-3-1.8-6.5-1.8-9-.3z" />
      <path d="M12 7.3v11.5" />
      <path d="M12 2.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" />
    </svg>
  );
}

const FEATURED_ICON: Record<FeaturedKind, () => ReactElement> = {
  hafez: BookIcon,
  tarot: CardStarIcon,
  coffee: CupIcon,
  istikhara: QuranIcon,
};

/* ---------- آیکون مراحل کارت‌های فال ---------- */

const STEP_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  focusable: false,
  "aria-hidden": true,
};

const STEP_ICON: Record<string, () => ReactElement> = {
  نیت: () => (
    <svg {...STEP_PROPS}>
      <path d="M12 20s-7-4.4-7-9.2A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7 2.8C19 15.6 12 20 12 20z" />
    </svg>
  ),
  غزل: () => (
    <svg {...STEP_PROPS}>
      <path d="M5 19l2.6-.5 9.6-9.6a2 2 0 0 0-2.8-2.8L4.8 15.7 5 19z" />
      <path d="M14 6.6l3.4 3.4" />
    </svg>
  ),
  تفسیر: () => (
    <svg {...STEP_PROPS}>
      <path d="M12 6.6C10.2 5.2 7.6 4.7 4 5v13c3.6-.3 6.2.2 8 1.6 1.8-1.4 4.4-1.9 8-1.6V5c-3.6-.3-6.2.2-8 1.6z" />
      <path d="M12 6.6v13" />
    </svg>
  ),
  نماد: () => (
    <svg {...STEP_PROPS}>
      <path d="M12 3.5l6.5 5.5L12 20.5 5.5 9z" />
      <path d="M5.5 9h13" />
    </svg>
  ),
  احساس: () => (
    <svg {...STEP_PROPS}>
      <path d="M3 12.5h3.2l2.3-5 3.2 9 2.4-4h6.9" />
    </svg>
  ),
  پیشگویی: () => (
    <svg {...STEP_PROPS}>
      <circle cx="12" cy="9.8" r="5.6" />
      <path d="M12 15.4V20M5.5 20h13" />
    </svg>
  ),
  چیدمان: () => (
    <svg {...STEP_PROPS}>
      <path d="M4 5.5h6.4v4.8H4z" />
      <path d="M13.6 5.5H20V19h-6.4z" />
      <path d="M4 12.6h6.4V19H4z" />
    </svg>
  ),
  فنجان: () => (
    <svg {...STEP_PROPS}>
      <path d="M6.5 8.5h11v3.8a5.5 5.5 0 0 1-11 0z" />
      <path d="M17.5 10h1.6a2.4 2.4 0 0 1 0 4.8h-2" />
      <path d="M5 20h13" />
    </svg>
  ),
  آیات: () => (
    <svg {...STEP_PROPS}>
      <path d="M4 6.8c2.4-1.4 5.6-1.4 8 .3 2.4-1.7 5.6-1.7 8-.3v10.6c-2.4-1.4-5.6-1.4-8 .3-2.4-1.7-5.6-1.7-8-.3z" />
      <path d="M12 7.1v10.6" />
    </svg>
  ),
  تأمل: () => (
    <svg {...STEP_PROPS}>
      <path d="M15.6 3.8a7.4 7.4 0 1 0 4.6 11.2A7.7 7.7 0 0 1 15.6 3.8z" />
      <path d="M18.4 3.2l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z" />
    </svg>
  ),
};

function StepItem({ label }: { label: string }) {
  const Icon = STEP_ICON[label];

  return (
    <li>
      {Icon ? (
        <span className="nova-step-icon" aria-hidden="true">
          <Icon />
        </span>
      ) : null}
      {label}
    </li>
  );
}

/* ---------- صحنه‌های تزئینی ---------- */

function AiScene() {
  return (
    <svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid meet" focusable="false">
      <defs>
        <radialGradient id="exp-orb" cx="36%" cy="30%" r="76%">
          <stop offset="0" stopColor="#fffaf4" />
          <stop offset=".4" stopColor="#e9c1b7" />
          <stop offset=".8" stopColor="#a8678a" />
          <stop offset="1" stopColor="#6b4557" />
        </radialGradient>
        <radialGradient id="exp-orb-glow">
          <stop offset="0" stopColor="#e9c1b7" stopOpacity=".55" />
          <stop offset="1" stopColor="#e9c1b7" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className="exp-pulse" cx="160" cy="110" r="84" fill="url(#exp-orb-glow)" />

      <g className="exp-spin">
        <ellipse cx="160" cy="110" rx="104" ry="34" fill="none" stroke="#e9c1b7" strokeOpacity=".6" strokeDasharray="3 6" />
        <circle cx="264" cy="110" r="4" fill="#f6dcae" />
      </g>

      <g className="exp-spin exp-spin--rev">
        <ellipse cx="160" cy="110" rx="104" ry="34" transform="rotate(62 160 110)" fill="none" stroke="#cdb7ee" strokeOpacity=".5" strokeDasharray="1.5 7" />
        <circle cx="160" cy="6" r="3" fill="#cdb7ee" />
      </g>

      <circle cx="160" cy="110" r="38" fill="url(#exp-orb)" />
      <ellipse cx="148" cy="97" rx="12" ry="7" fill="#fff" opacity=".6" />

      <g className="exp-twinkle" fill="#fff3e6">
        <circle cx="58" cy="52" r="2" />
        <circle cx="270" cy="52" r="2.2" style={{ animationDelay: "-1.2s" }} />
        <circle cx="48" cy="164" r="1.8" style={{ animationDelay: "-2s" }} />
        <circle cx="282" cy="170" r="2" style={{ animationDelay: "-0.6s" }} />
      </g>
    </svg>
  );
}

function DreamScene() {
  return (
    <svg viewBox="0 0 360 280" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <radialGradient id="dream-halo">
          <stop offset="0" stopColor="#f6e8ff" stopOpacity=".5" />
          <stop offset="1" stopColor="#f6e8ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="exp-dream-float">
        <circle cx="188" cy="104" r="108" fill="url(#dream-halo)" />
      </g>

      <g className="exp-twinkle" fill="#fff6e6">
        <circle cx="86" cy="46" r="2" />
        <circle cx="140" cy="26" r="1.5" style={{ animationDelay: "-1.1s" }} />
        <circle cx="318" cy="58" r="2.2" style={{ animationDelay: "-0.5s" }} />
        <circle cx="300" cy="192" r="1.6" style={{ animationDelay: "-1.8s" }} />
        <circle cx="36" cy="132" r="1.8" style={{ animationDelay: "-2.4s" }} />
        <circle cx="188" cy="72" r="1.4" style={{ animationDelay: "-0.9s" }} />
      </g>

      <g fill="none" stroke="#cdbdf0" strokeOpacity=".55" strokeWidth="1" strokeLinecap="round">
        <path d="M26 150l40-32 26 14 32-36" />
        <path d="M92 132l24 28" />
      </g>

      <g fill="#f7efff">
        <circle cx="26" cy="150" r="2.2" />
        <circle cx="66" cy="118" r="2.8" />
        <circle cx="92" cy="132" r="2" />
        <circle cx="124" cy="96" r="2.6" />
        <circle cx="116" cy="160" r="1.8" />
      </g>
    </svg>
  );
}

/* ---------- آیکون فال‌های کوچک ---------- */

const BIRTH_DOTS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  return [(32 + 25 * Math.sin(angle)).toFixed(1), (32 - 25 * Math.cos(angle)).toFixed(1)] as const;
});

function CandleIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="24" y="30" width="16" height="26" rx="3" fill="currentColor" fillOpacity=".18" />
      <path d="M32 30v-4" />
      <g className="exp-flicker">
        <path d="M32 8c4 5 6 8.5 6 12.5a6 6 0 0 1-12 0C26 16.5 28 13 32 8z" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

function TeaIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path className="exp-steam" d="M24 22c-3-3 3-5 0-9" />
      <path className="exp-steam exp-steam--2" d="M32 22c-3-3 3-5 0-9" />
      <path className="exp-steam exp-steam--3" d="M40 22c-3-3 3-5 0-9" />
      <path d="M14 28h32v6a16 16 0 0 1-16 16 16 16 0 0 1-16-16z" />
      <path d="M46 31h3a5 5 0 0 1 0 10h-4" />
      <ellipse cx="30" cy="54" rx="21" ry="3.5" />
    </svg>
  );
}

function LoveIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false">
      <path className="exp-heart" fill="currentColor" d="M32 54S9 40 9 25a11.5 11.5 0 0 1 23-3 11.5 11.5 0 0 1 23 3c0 15-23 29-23 29z" />
      <path d="M20 22c1-4 4-6 8-6" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function DailyIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false">
      <g className="exp-spin">
        <path d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <circle cx="32" cy="32" r="11" fill="currentColor" />
      <circle cx="28" cy="28" r="4" fill="#fff" opacity=".45" />
    </svg>
  );
}

function BirthIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false">
      <g className="exp-spin exp-spin--slow">
        {BIRTH_DOTS.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 2.2 : 1.4} fill="currentColor" />
        ))}
      </g>
      <path transform="translate(20 20)" fill="currentColor" d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" />
    </svg>
  );
}

const MINI_ICON: Record<MiniKind, () => ReactElement> = {
  candle: CandleIcon,
  tea: TeaIcon,
  love: LoveIcon,
  daily: DailyIcon,
  birth: BirthIcon,
};

/* ---------- کامپوننت اصلی ---------- */

export default function Experiences() {
  return (
    <section className="experiences-section" id="experiences" aria-labelledby="experiences-title">
      <div className="experiences-heading" data-reveal>
        <span className="section-eyebrow">✦ پیشگویی آینده و تفسیر و تعبیر خواب ✦</span>

        <h2 id="experiences-title">
          فال آنلاین و تعبیر خواب
          <span> در نیلوا‌مون</span>
        </h2>

        <p>
          فال حافظ آنلاین با معنی و تفسیر، فال تاروت، فال قهوه، استخاره‌ی آنلاین
          با قرآن و تعبیر خواب با هوش مصنوعی؛ همه‌ی تجربه‌ها در نیلوا‌مون هستند.
          هر کدام را که دلت خواست انتخاب کن.
        </p>
      </div>

      <div className="exp-wrap">
        {/* ===== ۱) هوش مصنوعی نیلوا‌مون ===== */}

        <div className="exp-group">
          <div className="exp-group-head" data-reveal>
            <h3>
              <span>همراه هوشمند نیلوا‌مون | </span>
              تعبیر خواب، فال و پیشگویی با هوش مصنوعی
            </h3>
            <p>صحبت با هوش مصنوعی نیلوا‌مون و دوستی مجازی</p>
          </div>

          <article className="exp-ai" id="nilva-ai" data-reveal>
            <div className="exp-ai-body">
              <span className="exp-note">همراه هوشمند و دوست مهربان تو</span>

              <h4 className="exp-title">هوش مصنوعی نیلوا‌مون</h4>

              <p className="exp-desc">
                همراه هوشمند نیلوا‌مون مثل دوستی آگاه، مهربان و صبور کنارت است. اگر
                خوابی دیده‌ای که ذهنت را مشغول کرده و نیاز به تحلیل داری، می‌توانی
                آن را با هوش مصنوعی ما در میان بگذاری، از زاویه‌ای تازه به آن نگاه
                کنی و معنایش را ببینی. گفت‌وگو ساده و بدون قضاوت است؛ با نیلوا‌مون
                می‌توانی فال اختصاصی، طالع‌بینی و پیشگویی آینده را با نیت و سؤال
                خودت تجربه کنی!
              </p>

              <ul className="exp-ai-features">
                <li>
                  <strong>تعبیر خواب</strong>
                  بررسی نمادها و تعبیر و تحلیل خوابی که دیده‌ای
                </li>
                <li>
                  <strong>فال اختصاصی</strong>
                  انواع فال با نیت شخصی خودت، طالع‌بینی و پیشگویی آینده
                </li>
                <li>
                  <strong>دوستی و مشاوره</strong>
                  بیان افکار و راهنمایی، دوستی و گفت‌وگو بدون قضاوت
                </li>
              </ul>

              <a className="exp-cta" href="/tabir-khab/ai">
                شروع گفت‌وگو با هوش مصنوعی
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M19 12H5M11 18L5 12L11 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>

            <div className="exp-ai-window">
              <div className="exp-ai-art" aria-hidden="true">
                <AiScene />
              </div>
              <div className="exp-meta exp-meta--top" aria-hidden="true">
                <span className="exp-chip">گفت‌وگو</span>
                <span className="exp-num">✦</span>
              </div>
              <span className="exp-ai-glint" aria-hidden="true" />
            </div>
          </article>
        </div>

        {/* ===== ۲) تعبیر خواب ===== */}

        <article className="exp-dream" id="dream" data-reveal aria-labelledby="dream-title">
          <div className="exp-dream-body">
            <h3 className="exp-dream-title" id="dream-title">
              تعبیر خواب با هوش مصنوعی
            </h3>

            <p className="exp-dream-desc">
              خوابی که صبح یادت می‌ماند یا نشانه‌هایی که در خوابت دیدی، قطعاً معنا و
              مفهوم پنهانی دارند. اینجا می‌توانی خوابت را برای نیلوا‌مون تعریف کنی و
              تعبیر خواب با هوش مصنوعی را تجربه کنی، یا حتی در کتابخانه دنبال معنای
              خواب‌هایت بگردی. تعبیر خواب‌هایت، هم از لحاظ روان‌شناسی و هم از لحاظ
              معنوی، بررسی می‌شود!
            </p>

            <ul className="exp-dream-points">
              <li>تعبیر خواب با هوش مصنوعی به فارسی</li>
              <li>تعبیر خواب توسط معبران معروف، همچون حضرت یوسف  (ع)</li>
              <li>توجه به احساسات و فضای رؤیا با نگاه روان‌شناسی نوین</li>
              <li>تفسیر خواب‌های تکراری</li>
            </ul>

            <a className="exp-cta" href="/tabir-khab">
              شروع تعبیر خواب
<svg
  viewBox="0 0 24 24"
  width="17"
  height="17"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M19 12H5M11 18L5 12L11 6"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>            </a>
          </div>

          <div className="exp-dream-visual" style={BOX_DREAM}>
            <Image
              src={IMG.dream}
              alt="تعبیر خواب آنلاین با هوش مصنوعی، آسمان شب با ماه و ستاره"
              fill
              sizes="(max-width: 820px) 92vw, 45vw"
              className="exp-dream-image"
              style={COVER}
            />
            <span className="exp-dream-veil" aria-hidden="true" />
            <div className="exp-dream-art" aria-hidden="true">
              <DreamScene />
            </div>
            <div className="exp-meta exp-meta--top" aria-hidden="true">
              <span className="exp-chip">رؤیا</span>
              <span className="exp-num">✦</span>
            </div>
            <span className="exp-ai-glint" aria-hidden="true" />
          </div>
        </article>

        {/* ===== ۳) فال‌های اصلی و استخاره ===== */}

        <div className="exp-group exp-group--fortunes">
          <div className="exp-group-head" data-reveal>
            <h3>فال آنلاین؛ از فال حافظ و تاروت تا قهوه و استخاره‌ی قرآنی</h3>
            <p>
              فال‌های اختصاصی نیلوا‌مون را با نیت خودت انتخاب کن و معنا و تحلیل هر
              کدام را در کنار تفسیرش بخوان.
            </p>
          </div>

          <div className="nova-grid exp-grid-four">
            {featured.map((item, index) => {
              const Icon = FEATURED_ICON[item.kind];

              return (
                <article
                  className={`nova-card nova-card--${item.kind}`}
                  id={item.id}
                  key={item.id}
                  data-reveal
                  data-reveal-delay={index * 120}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1040px) 92vw, 46vw"
                    className="nova-image"
                    style={COVER_TOP}
                  />

                  <div className="nova-top">
                    <span className="nova-index" aria-hidden="true">
                      <Icon />
                    </span>
                  </div>

                  <div className="nova-panel">
                    <span className="nova-note">{item.note}</span>
                    <h4 className="nova-title">{item.title}</h4>
                    <p className="nova-desc">{item.description}</p>

                    <ul className="nova-steps" aria-label="مراحل">
                      {item.steps.map((step) => (
                        <StepItem key={step} label={step} />
                      ))}
                    </ul>

                    <a className="exp-cta" href={item.href}>
                      {item.cta}
<svg
  viewBox="0 0 24 24"
  width="17"
  height="17"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M19 12H5M11 18L5 12L11 6"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* ===== ۴) تجربه‌های دیگر ===== */}

        <div className="exp-group">
          <div className="exp-group-head" data-reveal>
            <h3>فال روزانه، فال عشق، ماه تولد، شمع و چای</h3>
            <p>تجربه‌های جذاب و دلنشین برای روزهای مختلف زندگی.</p>
          </div>

          <div className="exp-mini-grid exp-mini-grid--other">
            {minis.map((item, index) => {
              const Icon = MINI_ICON[item.kind];

              return (
                <article
                  className={`exp-mini exp-mini--${item.kind}`}
                  id={item.id}
                  key={item.id}
                  style={BOX_MINI}
                  data-reveal
                  data-reveal-delay={index * 90}
                >
                  <div className="exp-mini-media" style={MEDIA_MINI}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 40vw"
                      className="exp-mini-image"
                      style={COVER}
                    />
                  </div>

                  <div className="exp-mini-text">
                    <div className="exp-mini-head">
                      <div className="exp-mini-art" aria-hidden="true">
                        <Icon />
                      </div>
                      <h4 className="exp-title">{item.title}</h4>
                    </div>

                    <p className="exp-desc">{item.description}</p>
                    <a className="exp-cta" href={item.href}>
                      {`ورود به ${item.title}`}
<svg
  viewBox="0 0 24 24"
  width="17"
  height="17"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M19 12H5M11 18L5 12L11 6"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="home-more">
          <a href="/fal" className="nv-button nv-button--primary">
            مشاهده همه فال‌ها
          </a>
        </div>
      </div>
    </section>
  );
}