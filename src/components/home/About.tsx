
export default function About() {
  return (
    <section
      className="nm-about-section"
      id="about"
      aria-labelledby="nm-about-title"
    >
      <div className="nm-about-shell">

        {/* Brand story */}
        <div className="nm-about-copy" data-reveal>
          <div className="nm-about-eyebrow">
            <span className="nm-about-eyebrow-line" />
            <span>درباره نیلوا‌مون</span>
            <span className="nm-about-eyebrow-index">01 / هویت برند</span>
          </div>

          <h2 id="nm-about-title">
            روایت‌ها را بخوان؛
            <span>معنا را خودت پیدا کن.</span>
          </h2>

          <div className="nm-about-prose">
            <p>
              نیلوا‌مون فضایی برای همراه شدن با شعر، نمادها و پرسش‌هایی است
              که گاهی در ذهنمان می‌مانند. اینجا می‌توانی به دنیای غزل‌های
              حافظ سر بزنی، با کارت‌های تاروت و نقش‌های فال قهوه آشنا شوی
              یا خوابی را که دیده‌ای از زاویه‌ای تازه بررسی کنی.
            </p>

            <p>
              از فال حافظ با معنی و تفسیر گرفته تا تعبیر خواب با هوش
              مصنوعی و آشنایی با نمادهای گوناگون، هر تجربه در نیلوا‌مون
              فرصتی است برای کنجکاوی، خواندن و پیدا کردن برداشتی تازه.
              در کنار این تجربه‌ها، مجله نیلوا‌مون نیز به موضوعاتی
              مانند روان‌شناسی، خودشناسی و سبک زندگی می‌پردازد.
            </p>

            <p className="nm-about-note">
              ما باور داریم معنا همیشه یک پاسخ از پیش آماده نیست.
              فال‌ها و نمادها را می‌توان بهانه‌ای برای تأمل و نگاه
              دوباره دانست؛ نه پیش‌بینی قطعی آینده و نه جایگزینی
              برای تصمیم‌گیری آگاهانه.
            </p>
          </div>

          <div className="nm-about-actions">
            <a href="#experiences" className="nm-about-primary">
              <span>کشف تجربه‌های نیلوا‌مون</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M19 12H5M11 18L5 12L11 6"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a href="#journal" className="nm-about-secondary">
              آشنایی با مجله
            </a>
          </div>
        </div>

        {/* Brand principles */}
        <aside
          className="nm-about-index"
          aria-label="بخش‌های اصلی نیلوا‌مون"
          data-reveal
          data-reveal-delay="150"
        >
          <div className="nm-about-index-head">
            <span>جهان نیلوا‌مون</span>
            <span>01 — 03</span>
          </div>

          <div className="nm-about-index-list">

            <a href="#hafez" className="nm-about-index-item">
              <span className="nm-about-number">01</span>
              <span className="nm-about-item-copy">
                <strong>شعر و روایت</strong>
                <span>
                  از غزل‌های حافظ تا خواندن فال و معنی شعر
                </span>
              </span>
              <span className="nm-about-arrow" aria-hidden="true">↗</span>
            </a>

            <a href="#tarot" className="nm-about-index-item">
              <span className="nm-about-number">02</span>
              <span className="nm-about-item-copy">
                <strong>نماد و نشانه</strong>
                <span>
                  تاروت، فال قهوه و دنیای نشانه‌های نمادین
                </span>
              </span>
              <span className="nm-about-arrow" aria-hidden="true">↗</span>
            </a>

            <a href="#dream" className="nm-about-index-item">
              <span className="nm-about-number">03</span>
              <span className="nm-about-item-copy">
                <strong>خواب و شناخت</strong>
                <span>
                  تعبیر خواب با هوش مصنوعی و نگاهی تازه به نمادها
                </span>
              </span>
              <span className="nm-about-arrow" aria-hidden="true">↗</span>
            </a>

          </div>

          <div className="nm-about-index-foot">
            <span className="nm-about-foot-mark">N.</span>
            <span>هر تجربه، دریچه‌ای به یک نگاه تازه</span>
          </div>
        </aside>

      </div>
    </section>
  );
}
