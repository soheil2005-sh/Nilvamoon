export const HAFEZ_FAQ = [
  {
    question: "چگونه فال حافظ بگیریم؟",
    answer:
      "نیت کن، چند لحظه به موضوع یا آرزویی که در دلت داری فکر کن و دکمهٔ گرفتن فال را بزن. یک غزل کامل از دیوان حافظ برایت باز می‌شود. می‌توانی شعر را بخوانی، معنی سادهٔ بیت‌ها را ببینی و بعد سراغ تفسیر فال بروی.",
  },
  {
    question: "آیا فال حافظ آنلاین رایگان است؟",
    answer:
      "بله، فال حافظ در نیلوا‌مون کاملاً رایگان است و برای گرفتن فال محدودیتی در تعداد دفعات وجود ندارد. بدون ثبت‌نام و وارد کردن اطلاعات شخصی می‌توانی هر چند بار که خواستی فال تازه بگیری.",
  },
  {
    question: "معنی و تعبیر فال حافظ چه تفاوتی دارند؟",
    answer:
      "معنی، توضیح روان شعر و مفهوم بیت‌های حافظ است؛ اینکه واژه‌ها و تصویرهای شعر چه معنایی دارند. تعبیر، برداشتی از همان غزل در ارتباط با نیت و حال‌وهوای امروز توست. اول معنی را بخوان تا با شعر آشنا شوی و بعد تفسیر را دنبال کن.",
  },
  {
    question: "آیا باید قبل از فال گرفتن نیت کنیم؟",
    answer:
      "نیت کردن از رسم‌های رایج فال حافظ است. بهتر است پیش از باز کردن دیوان، موضوعی را که در ذهن داری مشخص کنی و چند لحظه به آن فکر کنی. خواندن عبارت‌های مخصوص فال یا آداب دیگر هم به سلیقه و رسم خودت بستگی دارد.",
  },
  {
    question: "چرا ممکن است تعبیر یک غزل با نیت ما کاملاً هماهنگ نباشد؟",
    answer:
      "شعر حافظ چندلایه است و هر غزل می‌تواند برداشت‌های متفاوتی داشته باشد. گاهی بیتی که در نگاه اول به آن توجه نکرده‌ای، بیشتر از بقیه با حال‌وهوای نیتت ارتباط پیدا می‌کند. برای همین بهتر است شعر را کامل بخوانی و فقط به یک بیت بسنده نکنی.",
  },
];

/* ---------- انیمیشن‌های ساده و آرام (همین‌جا تعریف شده‌اند؛ جای دیگری چیزی لازم نیست) ---------- */

const DECOR_CSS = `
.hz-sway { animation: hz-sway 8s ease-in-out infinite; transform-origin: 50% 90%; }
.hz-float { animation: hz-float 7s ease-in-out infinite; }
.hz-twinkle { animation: hz-twinkle 3.6s ease-in-out infinite; }
.hz-fall { animation: hz-fall 15s linear infinite; opacity: 0.5; will-change: transform, opacity; }

@keyframes hz-sway {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(6deg); }
}
@keyframes hz-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}
@keyframes hz-twinkle {
  0%, 100% { opacity: 0.25; transform: scale(0.7); }
  50% { opacity: 1; transform: scale(1.15); }
}
@keyframes hz-fall {
  0%   { transform: translate(0, -24px) rotate(0deg); opacity: 0; }
  10%  { opacity: 0.85; }
  25%  { transform: translate(22px, 120px) rotate(80deg); }
  50%  { transform: translate(-16px, 250px) rotate(190deg); }
  75%  { transform: translate(20px, 380px) rotate(280deg); opacity: 0.8; }
  100% { transform: translate(-6px, 520px) rotate(380deg); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .hz-sway, .hz-float, .hz-twinkle, .hz-fall { animation: none !important; }
}
`;

const PETAL_ANGLES = [0, 72, 144, 216, 288];
const STAMEN_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/* گل شکوفه: آیکون ظریف با پنج گلبرگ و پرچم‌های کوچک */
function Blossom({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {PETAL_ANGLES.map((angle) => (
        <path
          key={angle}
          d="M50 52C36 42 32 22 42 14C46 11 49 13 50 18C51 13 54 11 58 14C68 22 64 42 50 52Z"
          transform={`rotate(${angle} 50 50)`}
          fill="var(--rose)"
          fillOpacity="0.45"
          stroke="var(--plum)"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ))}
      {STAMEN_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path
            d="M50 50V37"
            stroke="var(--gold-text)"
            strokeOpacity="0.7"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="50" cy="35.5" r="1.9" fill="var(--gold-text)" fillOpacity="0.85" />
        </g>
      ))}
      <circle cx="50" cy="50" r="4" fill="var(--gold-text)" fillOpacity="0.8" />
    </svg>
  );
}

function Sparkle({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z"
        fill="var(--gold-text)"
        fillOpacity="0.75"
      />
    </svg>
  );
}

/* گلبرگ در حال افتادن: هر کدام اندازه، جای شروع و زمان خودش را دارد */
function Falling({
  left,
  delay,
  duration,
  size = 12,
}: {
  left: string;
  delay: number;
  duration: number;
  size?: number;
}) {
  return (
    <span
      className="hz-fall absolute block"
      style={{
        left,
        top: 0,
        width: size,
        height: size * 1.3,
        borderRadius: "90% 10% 90% 10%",
        background: "linear-gradient(145deg, var(--rose), var(--plum))",
        animationDelay: `${-delay}s`,
        animationDuration: `${duration}s`,
      }}
    />
  );
}

const FALLING = [
  { left: "6%", delay: 0, duration: 14, size: 11 },
  { left: "15%", delay: 6, duration: 17, size: 14 },
  { left: "26%", delay: 3, duration: 15, size: 10 },
  { left: "37%", delay: 9, duration: 18, size: 13 },
  { left: "48%", delay: 1, duration: 16, size: 11 },
  { left: "58%", delay: 11, duration: 14, size: 15 },
  { left: "69%", delay: 4, duration: 17, size: 10 },
  { left: "79%", delay: 8, duration: 15, size: 13 },
  { left: "88%", delay: 2, duration: 18, size: 11 },
  { left: "95%", delay: 12, duration: 16, size: 12 },
];

/* گل و گلبرگ: برای بخش «فال حافظ چیست» */
function BloomDecor() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
      aria-hidden="true"
    >
      <Blossom className="hz-sway absolute left-4 top-4 h-12 w-12 sm:left-7 sm:top-6 sm:h-16 sm:w-16" />
      <Blossom
        className="hz-sway absolute bottom-4 right-5 h-10 w-10 sm:bottom-6 sm:right-8 sm:h-14 sm:w-14"
        style={{ animationDelay: "-3s" }}
      />
      <Blossom
        className="hz-sway absolute bottom-6 left-[34%] hidden h-8 w-8 sm:block"
        style={{ animationDelay: "-5s" }}
      />
      {FALLING.map((p) => (
        <Falling key={p.left} {...p} />
      ))}
    </div>
  );
}

/* ماه و ستاره: برای بخش «تفسیر غزل را چطور بخوانیم» */
function NightDecor() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="hz-float absolute left-5 top-5 h-11 w-11 sm:left-8 sm:top-7 sm:h-14 sm:w-14"
        style={{ filter: "drop-shadow(0 0 12px rgba(240,196,108,0.45))" }}
        focusable="false"
      >
        <path
          d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z"
          fill="var(--gold-text)"
          fillOpacity="0.5"
        />
      </svg>
      <Sparkle className="hz-twinkle absolute left-[24%] top-[12%] h-4 w-4" />
      <Sparkle
        className="hz-twinkle absolute right-[16%] top-[16%] h-3 w-3"
        style={{ animationDelay: "-1.2s" }}
      />
      <Sparkle
        className="hz-twinkle absolute bottom-[16%] left-[42%] h-3.5 w-3.5"
        style={{ animationDelay: "-2.2s" }}
      />
      <Blossom className="hz-sway absolute bottom-4 right-5 h-12 w-12 sm:bottom-6 sm:right-8 sm:h-16 sm:w-16" />
      <Blossom
        className="hz-sway absolute bottom-5 left-5 hidden h-9 w-9 sm:block"
        style={{ animationDelay: "-4s" }}
      />
      {FALLING.filter((_, i) => i % 2 === 0).map((p) => (
        <Falling key={p.left} {...p} />
      ))}
    </div>
  );
}

export default function HafezGuide() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <style>{DECOR_CSS}</style>

      <section
        id="hafez-guide"
        className="relative isolate mx-auto w-full max-w-4xl scroll-mt-28 overflow-hidden rounded-[1.8rem] border p-5 sm:rounded-[2.1rem] sm:p-9"
        aria-labelledby="hafez-about"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        <BloomDecor />

        <div className="relative z-10">
          <h2
            id="hafez-about"
            className="text-xl font-bold sm:text-2xl"
            style={{ color: "var(--foreground)" }}
          >
            فال حافظ چیست و از کجا آمده است؟
          </h2>

          <p
            className="mt-5 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            خواجه شمس‌الدین محمد حافظ شیرازی، شاعر نام‌آشنای قرن هشتم
            هجری، با غزل‌هایی که از عشق، زندگی، امید، عرفان و تجربه‌های
            انسانی می‌گویند، جایگاه ویژه‌ای در فرهنگ و ادبیات ایران دارد.
            دیوان او در طول زمان به یکی از کتاب‌های محبوب ایرانیان تبدیل
            شد؛ کتابی که بسیاری از ما در موقعیت‌های مختلف به سراغش
            می‌رویم و با شعرهایش ارتباط می‌گیریم.
          </p>

          <p
            className="mt-4 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            لقب «لسان‌الغیب» از لقب‌های شناخته‌شدهٔ حافظ است؛ لقبی که
            به جایگاه خاص او در نگاه دوستداران شعر و اندیشه اشاره دارد.
            همین جایگاه و محبوبیت دیوان حافظ باعث شد رسم فال گرفتن با
            شعرهای او در میان مردم رواج پیدا کند.
          </p>

          <p
            className="mt-4 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            رسم فال گرفتن با دیوان حافظ ساده است: نیت می‌کنند، دیوان
            را می‌گشایند و غزلی را که پیش رویشان قرار می‌گیرد می‌خوانند.
            در بعضی محفل‌ها هم از شیوه‌هایی مثل مهره یا بیت‌شماری برای
            انتخاب غزل استفاده می‌شود. امروز همین تجربه به شکل فال حافظ
            آنلاین هم در دسترس است؛ با این تفاوت که متن شعر، معنی و
            تفسیر آن را می‌توانی یک‌جا بخوانی.
          </p>
        </div>
      </section>

      <section
        className="relative isolate mx-auto w-full max-w-4xl overflow-hidden rounded-[1.8rem] border p-5 sm:rounded-[2.1rem] sm:p-9"
        aria-labelledby="hafez-interpret-guide"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        <NightDecor />

        <div className="relative z-10">
          <h2
            id="hafez-interpret-guide"
            className="text-xl font-bold sm:text-2xl"
            style={{ color: "var(--foreground)" }}
          >
            تفسیر غزل حافظ را چطور بخوانیم؟
          </h2>

          <p
            className="mt-5 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            در این صفحه، هر فال سه بخش دارد. اول خود غزل را می‌خوانی؛
            بعد می‌توانی معنی ساده و روان بیت‌ها را ببینی تا با مفهوم
            شعر بهتر آشنا شوی. در مرحلهٔ آخر هم تفسیر کامل غزل را
            می‌خوانی؛ جایی که ارتباط شعر با نیت و حال‌وهوای تو بررسی
            می‌شود.
          </p>

          <p
            className="mt-4 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            در تعبیر فال حافظ، گاهی یک بیت یا تصویر شعری بیشتر از بقیه
            به چشم می‌آید و با موضوعی که در ذهن داری ارتباط پیدا می‌کند.
            لازم نیست همهٔ شعر را به یک سؤال محدود کنی؛ می‌توانی از
            معنی و فضای غزل لذت ببری و برداشت خودت را از آن پیدا کنی.
          </p>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-4xl rounded-[1.8rem] border p-5 sm:rounded-[2.1rem] sm:p-9"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
        aria-labelledby="hafez-faq"
      >
        <h2
          id="hafez-faq"
          className="text-xl font-bold sm:text-2xl"
          style={{ color: "var(--foreground)" }}
        >
          پرسش‌های رایج دربارهٔ فال حافظ
        </h2>

        <div className="mt-6 space-y-3">
          {HAFEZ_FAQ.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border p-4 sm:p-5"
              style={{
                background: "var(--glass-bg)",
                borderColor: "var(--glass-border)",
              }}
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold"
                style={{ color: "var(--foreground)" }}
              >
                {item.question}

                <span
                  className="shrink-0 transition group-open:rotate-45"
                  style={{ color: "var(--gold-text)" }}
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>

              <p
                className="mt-3 text-sm leading-9"
                style={{ color: "var(--muted)" }}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}