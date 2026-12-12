type FeatureKind =
  | "dream"
  | "hafez"
  | "tarot"
  | "ai"
  | "coffee"
  | "symbols"
  | "psychology"
  | "cooking";

const FEATURES: { kind: FeatureKind; title: string; subtitle: string; href: string }[] = [
  { kind: "dream", title: "تعبیر خواب", subtitle: "کشف معنای رویاها", href: "/tabir-khab" },
  { kind: "hafez", title: "فال حافظ", subtitle: "شعر و تفسیر", href: "/fal/hafez" },
  { kind: "tarot", title: "فال تاروت", subtitle: "پیام کارت‌ها", href: "/fal/tarot" },
  { kind: "ai", title: " نیلوا‌مون", subtitle: "هوش مصنوعی هوشمند تو", href: "/tabir-khab" },
  { kind: "coffee", title: "فال قهوه", subtitle: "راز نقش‌های فنجان", href: "/fal/coffee" },
  { kind: "symbols", title: "نمادها", subtitle: "دنیای نشانه‌ها", href: "/#symbols-atlas" },
  { kind: "psychology", title: "روانشناسی", subtitle: "سفری به دنیای درون", href: "/psychology" },
  { kind: "cooking", title: "آشپزی ", subtitle: "طعم‌های کوچک خانه", href: "/cooking" },
];

/* ستاره‌های آسمان: x و y بر حسب درصد، اندازه، تأخیر و مدت چشمک */
const SKY_STARS: [number, number, number, number, number][] = [
  [10, 22, 2, 0, 3.4],
  [22, 12, 1.6, 0.8, 2.8],
  [34, 30, 2.4, 1.4, 3.8],
  [18, 48, 1.6, 0.3, 3],
  [8, 64, 2, 1.1, 3.6],
  [26, 76, 1.8, 0.6, 2.6],
  [44, 86, 2.2, 1.7, 3.2],
  [58, 10, 2, 0.4, 3.5],
  [72, 18, 2.6, 1.2, 3],
  [84, 32, 1.6, 0.9, 2.7],
  [90, 52, 2.2, 0, 3.9],
  [80, 70, 1.8, 1.5, 3.1],
  [66, 84, 1.6, 0.2, 2.9],
  [50, 20, 1.4, 1, 3.3],
  [14, 38, 1.4, 1.9, 2.5],
  [88, 14, 1.8, 0.7, 3.7],
];

/* دهانه‌های ماه: [cx, cy, شعاع] */
const CRATERS: [number, number, number][] = [
  [262, 150, 17],
  [286, 222, 10],
  [168, 262, 14],
  [214, 112, 9],
  [236, 270, 21],
  [128, 186, 8],
  [300, 178, 6],
  [190, 205, 5],
];

/* لکه‌های تیرهٔ ماه: [cx, cy, rx, ry, زاویه] */
const MARIA: [number, number, number, number, number][] = [
  [238, 190, 46, 30, -24],
  [186, 150, 34, 22, 18],
  [270, 250, 30, 18, 30],
  [150, 228, 26, 20, -10],
];

/* ---------- ماه ---------- */

function LunarMoon() {
  return (
    <svg
      className="lunar-moon-svg"
      viewBox="46 46 308 308"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="lunar-lit" cx="34%" cy="30%" r="82%">
          <stop offset="0" stopColor="#fffaf4" />
          <stop offset=".28" stopColor="#f8e7de" />
          <stop offset=".56" stopColor="#e9c1b7" />
          <stop offset=".82" stopColor="#c291a3" />
          <stop offset="1" stopColor="#7d5069" />
        </radialGradient>

        <radialGradient id="lunar-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#2a2152" stopOpacity=".93" />
          <stop offset=".78" stopColor="#1d1840" stopOpacity=".93" />
          <stop offset="1" stopColor="#1d1840" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="lunar-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#e9c1b7" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".6" />
        </linearGradient>

        <clipPath id="lunar-disc">
          <circle cx="200" cy="200" r="150" />
        </clipPath>

        {/* بافت صخره‌ای سطح ماه (فقط یک بار رسم می‌شود) */}
        <filter
          id="lunar-texture"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018 0.024"
            numOctaves="5"
            seed="11"
            result="noise"
          />
          <feDiffuseLighting
            in="noise"
            lightingColor="#fff4ea"
            surfaceScale="3"
            diffuseConstant="1.05"
            result="lit"
          >
            <feDistantLight azimuth="235" elevation="60" />
          </feDiffuseLighting>
          <feComposite in="lit" in2="SourceGraphic" operator="in" />
        </filter>

        <filter id="lunar-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <g clipPath="url(#lunar-disc)">
        {/* بدنهٔ روشن */}
        <circle cx="200" cy="200" r="150" fill="url(#lunar-lit)" />

        {/* بافت */}
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="#fff"
          filter="url(#lunar-texture)"
          opacity=".62"
          style={{ mixBlendMode: "multiply" }}
        />

        {/* لکه‌های تیره */}
        <g filter="url(#lunar-soft)" opacity=".24">
          {MARIA.map(([cx, cy, rx, ry, angle]) => (
            <ellipse
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="#7d5069"
              transform={`rotate(${angle} ${cx} ${cy})`}
            />
          ))}
        </g>

        {/* دهانه‌ها */}
        {CRATERS.map(([cx, cy, r]) => (
          <g key={`${cx}-${cy}`}>
            <circle
              cx={cx - 1.5}
              cy={cy - 1.5}
              r={r}
              fill="none"
              stroke="rgba(255,255,255,.5)"
              strokeWidth="1.2"
            />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="rgba(107,69,87,.1)"
              stroke="rgba(107,69,87,.3)"
              strokeWidth="1.4"
            />
          </g>
        ))}

        {/* سایهٔ فاز ماه: آرام می‌لغزد */}
        <g className="lunar-shade">
          <circle cx="200" cy="200" r="175" fill="url(#lunar-shadow)" />
        </g>
      </g>

      {/* نور لبه */}
      <circle
        cx="200"
        cy="200"
        r="149.4"
        fill="none"
        stroke="url(#lunar-rim)"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/* ---------- تصویرهای کارت‌ها ---------- */

function TarotArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <g className="a-fan a-fan--l">
        <rect className="art-fill" x="48" y="14" width="24" height="38" rx="3.5" />
        <circle cx="60" cy="31" r="5" />
        <path d="M54 43h12" />
      </g>
      <g className="a-fan a-fan--r">
        <rect className="art-fill" x="48" y="14" width="24" height="38" rx="3.5" />
        <path d="M55 38l5-10 5 10z" />
        <path d="M54 44h12" />
      </g>
      <g className="a-bob">
        <rect className="art-fill" x="48" y="10" width="24" height="38" rx="3.5" />
        <path
          className="art-solid"
          d="M60 18l2.4 7.6L70 28l-7.6 2.4L60 38l-2.4-7.6L50 28l7.6-2.4z"
        />
      </g>
      <path
        className="art-solid a-twinkle"
        d="M98 10l1.3 3.2 3.2 1.3-3.2 1.3L98 19l-1.3-3.2-3.2-1.3 3.2-1.3z"
      />
      <path
        className="art-solid a-twinkle a-twinkle--2"
        d="M20 38l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
      />
    </svg>
  );
}

function HafezArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <path className="art-fill" d="M36 62V30a24 24 0 0 1 48 0v32z" />
      <path d="M42 62V31a18 18 0 0 1 36 0v31" strokeDasharray="2 3" opacity=".6" />
      <path
        className="art-solid a-twinkle"
        transform="translate(54 9) scale(.55)"
        d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
      />
      <path className="a-verse" d="M50 32h20" />
      <path className="a-verse a-verse--2" d="M52 39h16" />
      <path className="a-verse a-verse--3" d="M50 46h20" />
      <ellipse className="art-solid a-petal" cx="28" cy="4" rx="3.2" ry="1.9" />
      <ellipse className="art-solid a-petal a-petal--2" cx="92" cy="4" rx="3" ry="1.8" />
      <ellipse className="art-solid a-petal a-petal--3" cx="66" cy="4" rx="2.6" ry="1.6" />
    </svg>
  );
}

function CoffeeArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <path className="a-steam" d="M52 26c-4-4 4-7 0-12" />
      <path className="a-steam a-steam--2" d="M60 26c-4-4 4-7 0-12" />
      <path className="a-steam a-steam--3" d="M68 26c-4-4 4-7 0-12" />
      <path
        className="art-fill"
        d="M40 30h40v6a20 20 0 0 1-20 20 20 20 0 0 1-20-20z"
      />
      <path d="M80 33h3a6 6 0 0 1 0 12h-4.5" />
      <path d="M44 39q4 3 8 0t8 0 8 0" opacity=".6" />
      <ellipse cx="60" cy="58" rx="28" ry="4" />
    </svg>
  );
}

function DreamArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <path
        className="art-solid a-twinkle"
        d="M20 12l1.4 3.6L25 17l-3.6 1.4L20 22l-1.4-3.6L15 17l3.6-1.4z"
      />
      <path
        className="art-solid a-twinkle a-twinkle--2"
        d="M44 6l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
      />
      <path
        className="art-solid a-twinkle a-twinkle--3"
        d="M104 40l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"
      />
      <path
        className="art-solid"
        transform="translate(80 5) scale(.9)"
        d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
      />
      <g className="a-cloud">
        <g className="art-cloud">
          <circle cx="44" cy="46" r="9" />
          <circle cx="57" cy="39" r="12" />
          <circle cx="72" cy="46" r="8" />
          <rect x="38" y="46" width="40" height="10" rx="5" />
        </g>
      </g>
      <g className="a-cloud a-cloud--2">
        <g className="art-cloud art-cloud--soft">
          <circle cx="96" cy="26" r="5" />
          <circle cx="103" cy="23" r="6.5" />
          <rect x="91" y="26" width="22" height="6" rx="3" />
        </g>
      </g>
    </svg>
  );
}

function AiArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <circle className="art-solid a-glow" cx="60" cy="32" r="22" />
      <g className="a-spin">
        <ellipse cx="60" cy="32" rx="32" ry="11" strokeDasharray="3 4" />
        <circle className="art-solid" cx="92" cy="32" r="2.6" />
      </g>
      <g className="a-spin a-spin--rev">
        <ellipse
          cx="60"
          cy="32"
          rx="32"
          ry="11"
          transform="rotate(60 60 32)"
          strokeDasharray="1.5 5"
          opacity=".7"
        />
      </g>
      <circle className="art-solid" cx="60" cy="32" r="8" />
      <circle cx="57" cy="29" r="2.4" fill="#fff" stroke="none" opacity=".85" />
      <path
        className="art-solid a-twinkle"
        d="M100 10l1.3 3.2 3.2 1.3-3.2 1.3L100 19l-1.3-3.2-3.2-1.3 3.2-1.3z"
      />
      <path
        className="art-solid a-twinkle a-twinkle--2"
        d="M18 46l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
      />
    </svg>
  );
}

function SymbolsArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <circle className="a-spin" cx="60" cy="32" r="27" strokeDasharray="1.5 4.5" />
      <path
        className="art-fill"
        d="M24 32C38 14 82 14 96 32C82 50 38 50 24 32Z"
      />
      <g className="a-look">
        <circle className="art-solid" cx="60" cy="32" r="10" opacity=".88" />
        <circle className="art-dark" cx="60" cy="32" r="4.2" />
        <circle cx="57" cy="29" r="1.5" fill="#fff" stroke="none" />
      </g>
      <path className="art-solid" d="M60 3l2.5 3.5L60 10l-2.5-3.5z" />
    </svg>
  );
}

function PsychologyArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <g className="a-spin">
        <circle cx="60" cy="27" r="23" strokeDasharray="2 5" />
        <circle className="art-solid" cx="83" cy="27" r="2.2" />
      </g>
      <circle className="art-fill" cx="60" cy="26" r="12.5" />
      <path
        className="art-fill"
        d="M44 62c0-9.4 7.2-17 16-17s16 7.6 16 17z"
      />
      <path
        className="art-solid a-heart-beat"
        d="M60 30.4c-2.4-1.8-4-3.3-4-5a2.4 2.4 0 0 1 4-1.6 2.4 2.4 0 0 1 4 1.6c0 1.7-1.6 3.2-4 5z"
      />
      <path
        className="art-solid a-twinkle"
        d="M20 16l1.3 3.2 3.2 1.3-3.2 1.3L20 25l-1.3-3.2-3.2-1.3 3.2-1.3z"
      />
      <path
        className="art-solid a-twinkle a-twinkle--2"
        d="M100 42l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
      />
    </svg>
  );
}

function CookingArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" focusable="false">
      <path className="a-steam" d="M50 22c-3.4-3.4 3.4-6 0-10" />
      <path className="a-steam a-steam--2" d="M60 20c-3.4-3.4 3.4-6 0-10" />
      <path className="a-steam a-steam--3" d="M70 22c-3.4-3.4 3.4-6 0-10" />
      <path className="art-fill" d="M36 32h48v9a22 22 0 0 1-22 20 22 22 0 0 1-22-20z" />
      <path d="M32 32h56" />
      <path d="M36 35h-5m53 0h5" />
      <path d="M48 39q5 3.4 10 0t10 0 8 0" opacity=".6" />
      <ellipse cx="60" cy="61" rx="25" ry="3.2" />
      <path
        className="art-solid a-twinkle"
        d="M98 12l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"
      />
    </svg>
  );
}

const ART = {
  dream: DreamArt,
  hafez: HafezArt,
  tarot: TarotArt,
  ai: AiArt,
  coffee: CoffeeArt,
  symbols: SymbolsArt,
  psychology: PsychologyArt,
  cooking: CookingArt,
};

export default function Hero() {
  return (
    <section className="hero-section hero-v3" id="home">
      <div className="hero-v3__ambient hero-v3__ambient--one" />
      <div className="hero-v3__ambient hero-v3__ambient--two" />

      <div className="hero-v3__layout">
  
        {/* TEXT CONTENT */}

        <div className="hero-v3__copy">
          <div className="hero-v3__eyebrow">
            <span aria-hidden="true">✦</span>
            <span>تجربه های تازه، آرامش و کشف معنا</span>
            <span aria-hidden="true">✦</span>
          </div>

         <h1>
  تعبیر خواب با هوش مصنوعی
  <br />
  <span>و فال حافظ آنلاین</span>
</h1>

          <p className="hero-v3__welcome">
            به دنیای نیلوا‌مون خوش اومدی
          </p>

          <p className="hero-v3__description">
اینجا میتونی خواب‌ هات رو با کمک هوش مصنوعی تعبیر کنی، با نیت دلخواهت فال حافظ بگیری و معنی و تفسیر غزل‌ ها رو بخونی. می‌تونی فال تاروت و پاسور، فال قهوه و چای، استخاره قرآنی و دیگر تجربه های نمادین رو هم تجربه کنی.

نیلوا‌مون فقط به فال محدود نمیشه؛ اینجا می‌تونی مطالب روان‌شناسی و خودشناسی بخونی، در آزمون‌ ها و تست های روانشناسی مختلف شرکت کنی، با نماد و نشانه ها آشنا بشی و چیزهای تازه‌ای در دنیای آشپزی یاد بگیری.
          </p>

          <div className="hero-v3__actions">
            <a href="/experiences" className="hero-button">
              شروع تجربه‌ها
              <span aria-hidden="true">←</span>
            </a>
          </div>

          <div className="hero-v3__trust">
            <span>فال و تجربه‌های نمادین</span>
            <i />
            <span>تعبیر خواب با هوش مصنوعی</span>
            <i />
            <span>اطلس نمادها</span>
            <i />
            <span>مجله و خودشناسی</span>
          </div>
        </div>


        {/* LUNAR UNIVERSE */}

        <div
          className="lunar"
          role="group"
          aria-label="آشنایی با بخش‌های مختلف نیلوا‌مون"
        >
          <div className="lunar-box">
            <div className="lunar-stage">
              <div className="lunar-aura" aria-hidden="true" />
              <div className="lunar-ring lunar-ring--outer" aria-hidden="true" />

              <div className="lunar-ring lunar-ring--cards" aria-hidden="true">
                <span className="lunar-spark" />
              </div>

              {/* گنبد آسمان شب */}
              <div className="lunar-sky" aria-hidden="true">
                <div className="lunar-nebula" />
                <div className="lunar-rays" />

                {SKY_STARS.map(([x, y, size, delay, duration]) => (
                  <i
                    key={`${x}-${y}`}
                    className="lunar-star"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      width: size,
                      height: size,
                      animationDelay: `${delay}s`,
                      animationDuration: `${duration}s`,
                    }}
                  />
                ))}

                <span className="lunar-meteor" />

                <div className="lunar-ring lunar-ring--moon">
                  <span className="lunar-ring-star" />
                </div>

                <div className="lunar-moon-glow" />
                <div className="lunar-moon">
                  <LunarMoon />
                </div>

                <div className="lunar-label" lang="en">
                  ✦ NILVAMOON ✦
                </div>
              </div>

              <span className="lunar-sparkle lunar-sparkle--1" aria-hidden="true">✦</span>
              <span className="lunar-sparkle lunar-sparkle--2" aria-hidden="true">✧</span>
              <span className="lunar-sparkle lunar-sparkle--3" aria-hidden="true">✦</span>
              <span className="lunar-sparkle lunar-sparkle--4" aria-hidden="true">✧</span>
              <span className="lunar-sparkle lunar-sparkle--5" aria-hidden="true">✦</span>

              {/* کارت‌های مداری */}
              <div className="lunar-orbit">
                {FEATURES.map((feature, index) => {
                  const Art = ART[feature.kind];

                  return (
                    <div
                      key={feature.kind}
                      className={`lunar-item lunar-item--${index + 1}`}
                    >
                      <div className="lunar-pos">
                        <a
                          href={feature.href}
                          className={`lunar-card lunar-card--${feature.kind}`}
                          aria-label={`${feature.title} — ${feature.subtitle}`}
                        >
                          <span className="lunar-card-art" aria-hidden="true">
                            <Art />
                          </span>
                          <span className="lunar-card-text">
                            <strong>{feature.title}</strong>
                            <small>{feature.subtitle}</small>
                          </span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>برای کشف دنیای نیلوا‌مون اسکرول کن</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}