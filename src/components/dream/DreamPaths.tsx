import Link from "next/link";

import SectionIcon from "@/components/sections/SectionIcon";

/**
 * دو مسیر جدا برای تعبیر خواب:
 * ۱. تعبیر با هوش مصنوعی (همان قابلیت واقعی /tabir-khab)
 * ۲. کتابخانه‌ی الفبایی نمادها
 * تفکیک بصری روشن است تا کاربر بداند کدام مسیر چه چیزی به او می‌دهد.
 */
export default function DreamPaths() {
  return (
    <section className="nv-paths" aria-labelledby="dream-paths-title">
      <div className="nv-paths__head">
        <p className="nv-paths__eyebrow">دو مسیر متفاوت</p>
        <h2 id="dream-paths-title" className="nv-paths__title">
          خوابت را کجا ببریم؟
        </h2>
        <p className="nv-paths__lead">
          یک مسیر، خوابِ همین شبِ توست؛ مسیر دیگر، کتابخانه‌ای از نمادها که
          می‌توانی درباره‌شان بخوانی.
        </p>
      </div>

      <div className="nv-paths__grid">
        <Link href="/tabir-khab#dream-ai" className="nv-path nv-path--ai">
          <span className="nv-path__badge">مسیر هوش مصنوعی</span>
          <span className="nv-path__icon" aria-hidden="true">
            <SectionIcon name="sparkles" size={24} />
          </span>
          <h3 className="nv-path__title">خوابم را با هوش مصنوعی تعبیر کن</h3>
          <p className="nv-path__text">
            خوابت را با کلمات خودت می‌نویسی و نیلوا نمادهای اصلی، معنای
            احتمالی و یک توصیه‌ی آرام‌بخش را برایت می‌خواند.
          </p>
          <span className="nv-path__cta">
            نوشتن خواب
            <span aria-hidden="true">←</span>
          </span>
        </Link>

        <Link href="/tabir-khab/library" className="nv-path nv-path--library">
          <span className="nv-path__badge">مسیر کتابخانه</span>
          <span className="nv-path__icon" aria-hidden="true">
            <SectionIcon name="book" size={24} />
          </span>
          <h3 className="nv-path__title">کتابخانه‌ی تعبیر خواب</h3>
          <p className="nv-path__text">
            نمادها را بر اساس حروف الفبای فارسی یا موضوع پیدا کن و تعبیر
            ثبت‌شده‌ی هر نماد را بخوان.
          </p>
          <span className="nv-path__cta">
            ورود به کتابخانه
            <span aria-hidden="true">←</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
