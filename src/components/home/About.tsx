import Link from "next/link";

export default function About() {
  return (
    <section
      className="nm-about-section"
      id="about"
      aria-labelledby="nm-about-title"
    >
      <div className="nm-about-shell">

        {/* معرفی نیلوا‌مون */}
        <div className="nm-about-copy" data-reveal>
          <div className="nm-about-eyebrow">
            <span className="nm-about-eyebrow-line" />
            <span>درباره نیلوا‌مون</span>
            <span className="nm-about-eyebrow-index">
              از فال و پیشگویی تا سبک زندگی
            </span>
          </div>

          <h2 id="nm-about-title">
            نیلوا‌مون؛
            <span>از فال و نماد تا شناخت خود و زندگی</span>
          </h2>

          <div className="nm-about-prose">
            <p>
              نیلوا‌مون دنیایی چندبُعدی برای کنجکاوی، کشف و تجربه‌های
              تازه است؛ جایی که میتونی سراغ فال حافظ با معنی و تفسیر،
              فال قهوه و تاروت بری و با دنیای نمادها و نشانه‌ها بیشتر
              آشنا بشی.
            </p>

            <p>
              اینجا فقط به فال و نشانه‌ها محدود نمیشیم. میتونی
              خواب‌ هات رو با کمک هوش مصنوعی تعبیر و بررسی کنی، درباره
              روانشناسی و خودشناسی بخونی، در کتابخانه نیلوا‌مون
              چیزهای تازه کشف کنی یا حتی برای آشپزی و زندگی روزمره
              ایده بگیری.
            </p>

            <p>
              هدف ما ساختن فضایی متنوع هستش که هر بار با توجه به حال‌و‌هوا
              و کنجکاوی‌ات، چیزی تازه برای خوندن، یاد گرفتن و تجربه
              کردن توش پیدا کنی؛ از یک غزل حافظ و یک نماد قدیمی
              گرفته تا یک مطلب کاربردی یا دستور غذایی تازه.
            </p>
          </div>

          <div className="nm-about-actions">
            <Link href="/experiences" className="nm-about-primary">
              <span>گشت‌وگذار در نیلوا‌مون</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M19 12H5M11 18L5 12L11 6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link href="/magazine" className="nm-about-secondary">
              <span>مطالعه مطالب مجله</span>
<svg
  viewBox="0 0 24 24"
  width="18"
  height="18"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M7 17L17 7M8 7H17V16"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>            </Link>
          </div>
        </div>

        {/* مسیرهای دنیای نیلوا‌مون */}
        <aside
          className="nm-about-index"
          aria-label="بخش‌های مختلف نیلوا‌مون"
          data-reveal
          data-reveal-delay="150"
        >
          <div className="nm-about-index-head">
            <span>در نیلوا‌مون چه پیدا می‌کنی؟</span>
            <span>01 — 04</span>
          </div>

          <div className="nm-about-index-list">

            <Link href="/fal" className="nm-about-index-item">
              <span className="nm-about-number">۰۱</span>
              <span className="nm-about-item-copy">
                <strong>فال و تجربه‌های نمادین</strong>
                <span>
                  فال حافظ، تاروت، قهوه و تجربه‌های متنوع
                </span>
              </span>
<svg
  viewBox="0 0 24 24"
  width="18"
  height="18"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M7 17L17 7M8 7H17V16"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>            </Link>

            <Link href="/tabir-khab" className="nm-about-index-item">
              <span className="nm-about-number">۰۲</span>
              <span className="nm-about-item-copy">
                <strong>تعبیر خواب با هوش مصنوعی</strong>
                <span>
                  بررسی خواب‌ها و آشنایی با نمادهای آن‌ها
                </span>
              </span>
<svg
  viewBox="0 0 24 24"
  width="18"
  height="18"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M7 17L17 7M8 7H17V16"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>            </Link>

            <Link href="/atlas" className="nm-about-index-item">
              <span className="nm-about-number">۰۳</span>
              <span className="nm-about-item-copy">
                <strong>اطلس نمادها و نشانه‌ها</strong>
                <span>
                  شناخت ریشه‌ها و معنی نمادهای گوناگون
                </span>
              </span>
<svg
  viewBox="0 0 24 24"
  width="18"
  height="18"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M7 17L17 7M8 7H17V16"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>
            </Link>

            <Link href="/magazine" className="nm-about-index-item">
              <span className="nm-about-number">۰۴</span>
              <span className="nm-about-item-copy">
                <strong>مجله، خودشناسی و سبک زندگی</strong>
                <span>
                  روان‌شناسی، رابطه‌ها، یادگیری و آشپزی
                </span>
              </span>
<svg
  viewBox="0 0 24 24"
  width="18"
  height="18"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M7 17L17 7M8 7H17V16"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>            </Link>

          </div>

          <div className="nm-about-index-foot">
            <span className="nm-about-foot-mark">N.</span>
            <span>هر بار، چیزی تازه برای کشف کردن</span>
          </div>
        </aside>

      </div>
    </section>
  );
}
