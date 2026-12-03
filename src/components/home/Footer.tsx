
export default function Footer() {
const year = new Date().getFullYear().toLocaleString("fa-IR", {
  useGrouping: false,
});

  return (
    <footer className="site-footer nm-footer" id="contact">

      <div className="nm-footer-glow" aria-hidden="true" />

      <div className="nm-footer-container">

        {/* Top brand area */}
        <div className="nm-footer-top">

          <div className="nm-footer-brand">
            <a href="#home" className="nm-footer-wordmark">
              NilvaMoon
              <span className="nm-footer-wordmark-dot">.</span>
            </a>

            <span className="nm-footer-brand-caption">
              دنیایی برای کشف شعر، نماد و معنا
            </span>

            <p>
              نیلوا‌مون مجموعه‌ای از تجربه‌های نمادین و محتوای
              خواندنی است؛ برای لحظه‌هایی که دلت می‌خواهد
              از زاویه‌ای تازه به چیزها نگاه کنی.
            </p>
          </div>

          <div className="nm-footer-statement">
            <span className="nm-footer-kicker">
              یک جهان، چندین روایت
            </span>

            <h2>
              هر کشف،
              <span> از یک پرسش شروع می‌شود.</span>
            </h2>

            <a href="#home" className="nm-footer-backtop">
              <span>بازگشت به ابتدای صفحه</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 19V5M6 11L12 5L18 11"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

        </div>

        <div className="nm-footer-divider" />

        {/* Navigation columns */}
        <div className="nm-footer-navigation">

          <div className="nm-footer-column">
            <h3>دسترسی سریع</h3>

            <a href="#home">صفحه اصلی</a>
            <a href="#experiences">تجربه‌های نیلوا‌مون</a>
            <a href="#how-it-works">راهنمای استفاده</a>
            <a href="#symbols-atlas">فرهنگ نمادها</a>
            <a href="#about">درباره نیلوا‌مون</a>
          </div>

          <div className="nm-footer-column">
            <h3>فال‌ها و تجربه‌ها</h3>

            <a href="#hafez">فال حافظ و معنی غزل</a>
            <a href="#tarot">فال تاروت</a>
            <a href="#coffee">فال قهوه</a>
            <a href="#dream">تعبیر خواب با هوش مصنوعی</a>
            <a href="#experiences">سایر تجربه‌ها</a>
          </div>

          <div className="nm-footer-column">
            <h3>مجله نیلوا‌مون</h3>

            <a href="#psychology">
              روان‌شناسی و خودشناسی
            </a>

            <a href="#dreams">
              خواب و نمادها
            </a>

            <a href="#cooking">
              سبک زندگی و آشپزی
            </a>

            <a href="#journal">
              همه موضوعات مجله
            </a>
          </div>

        </div>

        <div className="nm-footer-divider nm-footer-divider-bottom" />

        {/* Copyright */}
        <div className="nm-footer-bottom">

          <span className="nm-footer-copyright">
            © {year} NilvaMoon
          </span>

          <span className="nm-footer-signature">
            ساخته‌شده برای لحظه‌های کشف و تأمل
          </span>

          <a href="#home" className="nm-footer-home-link">
            نیلوا‌مون
            <span>↑</span>
          </a>

        </div>

      </div>
    </footer>
  );
}
