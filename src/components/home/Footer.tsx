
export default function Footer() {
  const year = new Date()
    .getFullYear()
    .toLocaleString("fa-IR", { useGrouping: false });

  return (
    <footer className="site-footer nm-footer" id="contact">
      <div className="nm-footer-glow" aria-hidden="true" />

      <div className="nm-footer-top">
        <div className="nm-footer-brand">
          <a href="#home" className="nm-footer-wordmark">
            NilvaMoon.
          </a>

          <p className="nm-footer-tagline">
            هر کشف، از یک پرسش شروع می‌شود.
          </p>

          <p className="nm-footer-description">
            نیلوا‌مون فضایی برای خواندن نشانه‌ها، آشنایی با روایت‌ها و کشف
            نگاه‌های تازه به دنیای درون و پیرامون ماست.
          </p>
        </div>

        <nav className="nm-footer-navigation" aria-label="پیوندهای پایانی">
          <div className="nm-footer-column">
            <h3>دسترسی سریع</h3>
            <a href="#home">خانه</a>
            <a href="#experiences">تجربه‌ها</a>
            <a href="#how-it-works">چطور کار می‌کند؟</a>
            <a href="#symbols-atlas">فرهنگ نمادها</a>
            <a href="#about">درباره نیلوا‌مون</a>
          </div>

          <div className="nm-footer-column">
            <h3>فال‌ها و تجربه‌ها</h3>
            <a href="#hafez">فال حافظ</a>
            <a href="#tarot">تاروت</a>
            <a href="#coffee">فال قهوه</a>
            <a href="#dream">تعبیر خواب</a>
          </div>

          <div className="nm-footer-column">
            <h3>مجله نیلوا‌مون</h3>
            <a href="#psychology">روان‌شناسی</a>
            <a href="#dreams">دنیای خواب‌ها</a>
            <a href="#cooking">سبک زندگی</a>
            <a href="#journal">همه مطالب</a>
          </div>
        </nav>
      </div>

      <div className="nm-footer-bottom">
        <span>© {year} NilvaMoon</span>
        <span>ساخته‌شده برای لحظه‌های کشف</span>
      </div>
    </footer>
  );
}
