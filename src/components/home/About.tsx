export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-inner" data-reveal>
        <span className="section-eyebrow">درباره نیلوا‌مون</span>
        <h2 id="about-title">جادو، گاهی فقط <span>یک لحظه مکث است.</span></h2>
        <p>نیلوا‌مون فضایی برای شعر، نمادها و کنجکاوی‌های کوچک روزمره است؛ جایی برای مکث کردن، خواندن و دیدن یک موضوع از زاویه‌ای تازه. اینجا قرار نیست به جای تو تصمیم بگیرد؛ قرار است همراه لحظه‌های کشف و تأملت باشد.</p>
        <a href="#experiences" className="about-link">شروع گشت‌وگذار <span aria-hidden="true">←</span></a>
      </div>
    </section>
  );
}
