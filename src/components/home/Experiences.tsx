import Image from "next/image";
import type { ReactElement } from "react";

type FeaturedKind = "hafez" | "tarot" | "coffee";
type MiniKind = "candle" | "tea" | "love" | "daily" | "birth";

const featured: {
  id: string;
  kind: FeaturedKind;
  image: string;
  alt: string;
  category: string;
  number: string;
  note: string;
  title: string;
  description: string;
  action: string;
}[] = [
  {
    id: "hafez",
    kind: "hafez",
    image: "/images/experiences/hafez.jpg",
    alt: "تصویر فال حافظ",
    category: "شعر و معنا",
    number: "۰۱",
    note: "یک غزل، چند لایه معنا",
    title: "فال حافظ",
    description:
      "نیتی در دل کن و به دنیای غزل‌های حافظ قدم بگذار؛ با متن شعر، معنی روان و برداشتی برای تأمل بیشتر.",
    action: "رفتن به دنیای حافظ",
  },
  {
    id: "tarot",
    kind: "tarot",
    image: "/images/experiences/tarot.jpg",
    alt: "تصویر فال تاروت",
    category: "کارت و خودشناسی",
    number: "۰۲",
    note: "نمادهایی برای تأمل",
    title: "فال تاروت",
    description:
      "کارت‌ها را به چشم ابزاری نمادین برای مکث، پرسیدن سؤال‌های بهتر و نگاه تازه به موقعیتت ببین.",
    action: "آشنایی با کارت‌ها",
  },
  {
    id: "coffee",
    kind: "coffee",
    image: "/images/experiences/coffee.jpg",
    alt: "تصویر فال قهوه",
    category: "نشانه‌ها و نمادها",
    number: "۰۳",
    note: "روایت نمادها در فنجان",
    title: "فال قهوه",
    description:
      "با نقش‌های فنجان همراه شو و با نمادها و روایت‌های سنتی فال قهوه بیشتر آشنا شو.",
    action: "کشف نقش‌های فنجان",
  },
];

const minis: {
  id: string;
  kind: MiniKind;
  image: string;
  alt: string;
  title: string;
  description: string;
}[] = [
  {
    id: "candle",
    kind: "candle",
    image: "/images/experiences/candle.jpg",
    alt: "تصویر فال شمع",
    title: "فال شمع",
    description: "نگاهی آرام به شعله و نمادهای نور و سکوت.",
  },
  {
    id: "tea",
    kind: "tea",
    image: "/images/experiences/tea.jpg",
    alt: "تصویر فال چای",
    title: "فال چای",
    description: "روایت‌های ساده و گرم از برگ‌های ته فنجان.",
  },
  {
    id: "love",
    kind: "love",
    image: "/images/experiences/love.jpg",
    alt: "تصویر فال عشق",
    title: "فال عشق",
    description: "پیام‌هایی نمادین برای تأمل روی احساس و رابطه.",
  },
  {
    id: "daily",
    kind: "daily",
    image: "/images/experiences/daily.jpg",
    alt: "تصویر فال روزانه",
    title: "فال روزانه",
    description: "یک پیام کوتاه برای شروع روزت با نگاهی تازه.",
  },
  {
    id: "birth",
    kind: "birth",
    image: "/images/experiences/birth.jpg",
    alt: "تصویر فال ماه تولد",
    title: "فال ماه تولد",
    description: "ویژگی‌ها و نمادهای مرتبط با ماهی که در آن به دنیا آمده‌ای.",
  },
];

/* ---------- صحنهٔ کارت هوش مصنوعی ---------- */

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
        <ellipse
          cx="160"
          cy="110"
          rx="104"
          ry="34"
          fill="none"
          stroke="#e9c1b7"
          strokeOpacity=".6"
          strokeDasharray="3 6"
        />
        <circle cx="264" cy="110" r="4" fill="#f6dcae" />
      </g>
      <g className="exp-spin exp-spin--rev">
        <ellipse
          cx="160"
          cy="110"
          rx="104"
          ry="34"
          transform="rotate(62 160 110)"
          fill="none"
          stroke="#cdb7ee"
          strokeOpacity=".5"
          strokeDasharray="1.5 7"
        />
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

/* ---------- صحنهٔ کارت تعبیر خواب ---------- */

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

      {/* صورت‌فلکی خواب */}
      <g
        fill="none"
        stroke="#cdbdf0"
        strokeOpacity=".55"
        strokeWidth="1"
        strokeLinecap="round"
      >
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

      {/* نمادهای خواب: کلید و مارپیچ */}
      <g
        fill="none"
        stroke="#fff4e2"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g strokeOpacity=".3">
          <circle cx="66" cy="224" r="8" />
          <path d="M66 232v18M66 244h6" />
        </g>

        <path
          strokeOpacity=".24"
          d="M178 238c0-9 12-12 16-3 3 9-7 15-15 11-8-5-6-19 5-22 12-3 22 7 20 18"
        />
      </g>
    </svg>
  );
}

/* ---------- آیکون‌های کارت‌های کوچک ---------- */

const BIRTH_DOTS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  return [
    (32 + 25 * Math.sin(angle)).toFixed(1),
    (32 - 25 * Math.cos(angle)).toFixed(1),
  ] as const;
});

function CandleIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false">
      <circle className="exp-pulse" cx="32" cy="22" r="16" fill="currentColor" opacity=".16" />
      <rect x="25" y="32" width="14" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M32 32v-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        className="exp-flame"
        fill="currentColor"
        d="M32 10c4 5 6 8 6 12a6 6 0 0 1-12 0c0-3 1-5 3-7 1 2 1.5 3 2.5 3 1-2.5.5-5 .5-8z"
      />
    </svg>
  );
}

function TeaIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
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
      <path
        className="exp-heart"
        fill="currentColor"
        d="M32 54S9 40 9 25a11.5 11.5 0 0 1 23-3 11.5 11.5 0 0 1 23 3c0 15-23 29-23 29z"
      />
      <path
        d="M20 22c1-4 4-6 8-6"
        fill="none"
        stroke="#fff"
        strokeOpacity=".55"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DailyIcon() {
  return (
    <svg viewBox="0 0 64 64" focusable="false">
      <g className="exp-spin">
        <path
          d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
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
      <path
        transform="translate(20 20)"
        fill="currentColor"
        d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
      />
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
    <section
      className="experiences-section"
      id="experiences"
      aria-labelledby="experiences-title"
    >
      <div className="experiences-heading" data-reveal>
        <span className="section-eyebrow">✦ مسیرهای کشف و شهود ✦</span>

        <h2 id="experiences-title">
          امروز دلت می‌خواد <span>کدوم دنیا رو کشف کنی؟</span>
        </h2>

        <p>
          از هوش مصنوعی نیلوا‌مون و تعبیر خواب با هوش مصنوعی تا فال حافظ، تاروت
          و قهوه؛ راه خودت رو انتخاب کن.
        </p>
      </div>

      <div className="exp-wrap">
        {/* ===== ۱) هوش مصنوعی ===== */}
        <div className="exp-group">
          <div className="exp-group-head" data-reveal>
            <h3>هوش مصنوعی نیلوا‌مون</h3>
            <p>همراه هوشمند تو برای کشف و تأمل.</p>
          </div>

          <article className="exp-ai" id="nilva-ai" data-reveal>
            <div className="exp-ai-body">
              <span className="exp-note">همراه هوشمند تو</span>
              <h4 className="exp-title">Nilva AI</h4>
              <p className="exp-desc">
                همراهی هوشمند برای پرسیدن سؤال‌های بهتر، فهمیدن نمادها و نگاه
                تازه به لحظه‌های روزمره؛ آرام، صمیمی و در کنار تو.
              </p>
              <div className="exp-foot">
                <span className="exp-status">در حال آماده‌سازی</span>
              </div>
            </div>

            <div className="exp-ai-window">
              <div className="exp-ai-art" aria-hidden="true">
                <AiScene />
              </div>

              <div className="exp-meta exp-meta--top">
                <span className="exp-chip exp-chip--night">همراه هوشمند</span>
                <span className="exp-num exp-chip--night">✦</span>
              </div>

              <span className="exp-ai-glint" aria-hidden="true" />
            </div>
          </article>
        </div>

        {/* ===== ۲) تعبیر خواب با هوش مصنوعی ===== */}
        <article
          className="exp-dream"
          id="dream"
          data-reveal
          aria-labelledby="dream-title"
        >
          <div className="exp-dream-body">
            <span className="exp-note">نمادها، تصویرها، معنا</span>

            <h3 className="exp-dream-title" id="dream-title">
              تعبیر خواب با هوش مصنوعی
            </h3>

            <p className="exp-dream-desc">
              خوابت را همان‌طور که به یاد داری بنویس؛ نیلوا‌مون نمادها،
              احساس‌ها و تصویرهای خواب را آرام کنار هم می‌گذارد تا نگاهی تازه
              به معنای احتمالی آن پیدا کنی.
            </p>

            <ul className="exp-dream-points">
              <li>تحلیل نمادها و تصویرها</li>
              <li>روایتی شخصی و بی‌قضاوت</li>
              <li>برای خواب‌های تکرارشونده</li>
            </ul>

            <div className="exp-dream-foot">
              <span className="exp-dream-cta">
                خوابت را برای تعبیر بنویس
                <span aria-hidden="true">✦</span>
              </span>
              <span className="exp-status">به‌زودی</span>
            </div>
          </div>

          <div className="exp-dream-visual">
            <Image
              src="/images/experiences/dream.jpg"
              alt="تعبیر خواب با هوش مصنوعی؛ هلال ماه، ستاره‌ها و نمادهای رؤیا"
              fill
              sizes="(max-width: 820px) 92vw, 45vw"
              className="exp-dream-image"
            />

            <span className="exp-dream-veil" aria-hidden="true" />

            <div className="exp-dream-art" aria-hidden="true">
              <DreamScene />
            </div>

            <div className="exp-dream-meta">
              <span className="exp-chip exp-chip--night">تعبیر خواب</span>
              <span className="exp-chip exp-chip--night">هوش مصنوعی</span>
            </div>

            <span className="exp-ai-glint" aria-hidden="true" />
          </div>
        </article>

        {/* ===== ۳) فال‌ها ===== */}
        <div className="exp-group exp-group--fortunes">
          <div className="exp-group-head" data-reveal>
            <h3>فال‌ها</h3>
            <p>روایت‌های کهن، با نگاهی تازه.</p>
          </div>

          <div className="nova-grid">
            {featured.map((item, index) => (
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
                  sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 31vw"
                  className="nova-image"
                />

                <div className="nova-top">
                  <span className="nova-category">{item.category}</span>
                  <span className="nova-index">{item.number}</span>
                </div>

                <div className="nova-panel">
                  <span className="nova-note">{item.note}</span>
                  <h4 className="nova-title">{item.title}</h4>
                  <p className="nova-desc">{item.description}</p>
                  <div className="nova-footer">
                    <span className="nova-action">{item.action}</span>
                    <span className="nova-status">در حال آماده‌سازی</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ===== ۴) تجربه‌های دیگر ===== */}
        <div className="exp-group">
          <div className="exp-group-head" data-reveal>
            <h3>تجربه‌های دیگر</h3>
            <p>نشانه‌های کوچکِ روزمره، برای لحظه‌ای مکث.</p>
          </div>

          <div className="exp-mini-grid exp-mini-grid--other">
            {minis.map((item, index) => {
              const Icon = MINI_ICON[item.kind];

              return (
                <article
                  className={`exp-mini exp-mini--${item.kind}`}
                  id={item.id}
                  key={item.id}
                  data-reveal
                  data-reveal-delay={index * 90}
                >
                  <div className="exp-mini-media">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 680px) 92vw, (max-width: 1000px) 46vw, 31vw"
                      className="exp-mini-image"
                    />
                  </div>

                  <div className="exp-mini-art" aria-hidden="true">
                    <Icon />
                  </div>

                  <div className="exp-mini-text">
                    <h4 className="exp-title">{item.title}</h4>
                    <p className="exp-desc">{item.description}</p>
                    <span className="exp-status">به‌زودی</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
