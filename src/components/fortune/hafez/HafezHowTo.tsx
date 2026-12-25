const STEPS = [
  {
    title: "آرام کردن ذهن و انتخاب نیت",
    body: "چند نفس آرام بکش و از شلوغی روز فاصله بگیر. نیت یعنی همان موضوعی که می‌خواهی درباره‌اش فکر کنی؛ یک دلخوشی، یک تصمیم یا یک دلتنگی.",
  },
  {
    title: "تمرکز روی سؤال یا موضوع",
    body: "نیت را در یک جملهٔ کوتاه برای خودت روشن کن. لازم نیست آن را جایی بنویسی یا به کسی بگویی؛ همین که بدانی دربارهٔ چه می‌پرسی کافی است.",
  },
  {
    title: "خواندن سوره حمد یا دعای کوتاه (اختیاری)",
    body: "بسیاری از اهل دل پیش از فال، سورهٔ حمد یا دعای کوتاهی می‌خوانند. این کار یک سنت پسندیده است، نه شرط گرفتن فال؛ اگر نمی‌خواهی، بدون آن هم می‌توانی ادامه بدهی.",
  },
  {
    title: "فشردن دکمهٔ گرفتن فال",
    body: "وقتی حس کردی آماده‌ای، دکمهٔ گرفتن فال را بزن. یکی از غزل‌های دیوان حافظ به‌صورت تصادفی برایت باز می‌شود.",
  },
  {
  title: "خواندن تعبیر فال و معنی غزل",
  body: "بعد از شعر، اول تعبیر فال را بخوان و ارتباطش را با نیتی که داشتی پیدا کن؛ بعد معنی سادهٔ بیت‌ها را مرور کن تا تصویر روشن‌تری از حرف حافظ داشته باشی.",
},
  {
    title: "مطالعهٔ معنی، تعبیر و ارتباط با نیت",
    body: "بعد از شعر، معنی ساده و سپس تفسیر را بخوان و ببین کدام بخشش به نیت تو نزدیک‌تر است. همان بخش، معمولاً جای فکر کردن دارد.",
  },
];

const INVOCATIONS = [
  "ای حافظ شیرازی، تو محرم هر رازی؛ تو را به خدا قسم می‌دهم که هر چه مصلحت می‌بینی برایم آشکار سازی.",
  "ای حافظ شیرازی، تو کاشف هر رازی؛ من طالب یک فالم، بر من بنما رازی.",
  "ای حافظ شیرازی، تو دانای هر رازی؛ بر من نظر اندازی، من خواهان یک فالم، بر من بنما رازی.",
];

function InvocationIcon({ index }: { index: number }) {
  const paths = [
    "M12 3.5 14.2 9.8 20.5 12 14.2 14.2 12 20.5 9.8 14.2 3.5 12 9.8 9.8 12 3.5Z",
    "M5 5.5h14v10H11l-4 3v-3H5z M8 9h8 M8 12h5",
    "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Z M12 7v5l3 2",
  ];

  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
      style={{
        color: "var(--gold-text)",
        background: "rgba(201,160,90,0.12)",
        border: "1px solid rgba(201,160,90,0.2)",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={paths[index]} />
      </svg>
    </span>
  );
}

export default function HafezHowTo() {
  return (
    
<section
  id="hafez-howto-guide"
  className="mx-auto w-full max-w-5xl scroll-mt-28 rounded-[1.8rem] border p-5 sm:rounded-[2.25rem] sm:p-8 md:p-10"
  aria-labelledby="hafez-howto"
  style={{
    background: "var(--glass-bg)",
    borderColor: "var(--glass-border)",
    boxShadow: "var(--glass-shadow)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
  }}
>

      <div className="mx-auto max-w-3xl text-center">
        <p
          className="text-xs font-medium"
          style={{ color: "var(--gold-text)" }}
        >
          راهنمای کوتاه
        </p>

        <h2
          id="hafez-howto"
          className="mt-2 text-xl font-bold sm:text-2xl"
          style={{ color: "var(--foreground)" }}
        >
          چطور فال حافظ بگیریم؟
        </h2>

        <p
          className="mt-3 text-xs leading-8 sm:text-sm sm:leading-9"
          style={{ color: "var(--muted)" }}
        >
          فال حافظ یک آیین ساده و قدیمی است. این شش قدم کمک می‌کند با آرامش
          بیشتری نیت کنی، غزل را بخوانی و با معنی و تعبیر آن همراه شوی.
        </p>
      </div>

      <ol className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-0.5"
            style={{
              background: "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.38)",
            }}

          >
            <div className="flex items-start gap-3">
              <span
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  background: "rgba(201,160,90,0.14)",
                  color: "var(--gold-text)",
                }}
                aria-hidden="true"
              >
                {(index + 1).toLocaleString("fa-IR")}
              </span>

              <div>
                <h3
                  className="text-sm font-bold leading-7"
                  style={{ color: "var(--foreground)" }}
                >
                  {step.title}
                </h3>

                <p
                  className="mt-1 text-xs leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  {step.body}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div
        className="mt-8 rounded-[1.75rem] border p-4 sm:mt-10 sm:rounded-3xl sm:p-7"
        style={{
          background: "var(--glass-bg)",
          borderColor: "var(--glass-border)",
          boxShadow: "var(--glass-shadow)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
        }}
      >
        <div className="text-center">
          <h3
            className="text-sm font-bold sm:text-base"
            style={{ color: "var(--foreground)" }}
          >
            سه عبارت به رسم قدیم
          </h3>
          <p
            className="mt-2 text-xs leading-7"
            style={{ color: "var(--muted)" }}
          >
            اگر دوست داشتی، پیش از گرفتن فال یکی از این عبارت‌ها را در دل بخوان.
          </p>
        </div>

        <div className="mt-5 grid gap-3">
          {INVOCATIONS.map((text, index) => (
            <div
              key={text}
              className="flex items-start gap-3 rounded-2xl border p-3.5 sm:p-4"
              style={{
                background: "rgba(255,255,255,0.035)",
                borderColor: "var(--glass-border)",
              }}
            >
              <InvocationIcon index={index} />
              <p
                className="text-xs leading-8 sm:text-sm sm:leading-9"
                style={{ color: "var(--foreground)" }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}