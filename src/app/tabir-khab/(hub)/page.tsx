import type { Metadata } from "next";
import Link from "next/link";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import SectionIcon from "@/components/sections/SectionIcon";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "تعبیر خواب با هوش مصنوعی و کتابخانه‌ی نمادها";
const DESCRIPTION =
  "خوابت را با همراه هوشمند نیلوا‌مون بخوان یا در کتابخانه‌ی الفبایی نمادهای خواب جست‌وجو کن؛ دو مسیر مستقل برای شناختن خواب‌ها.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tabir-khab" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tabir-khab",
    locale: "fa_IR",
    type: "website",
  },
};

const AI_POINTS = ["گفت‌وگوی چندمرحله‌ای", "خواندن نمادها", "لحن آرام و محتاط"];
const LIBRARY_POINTS = ["مرور الفبای فارسی", "دسته‌بندی موضوعی", "جست‌وجوی ساده"];

const MIND_CARDS = [
  {
    icon: "book",
    title: "پردازش خاطرات",
    text: "مغز هنگام خواب همچنان در حال پردازش و سازمان‌دهی اطلاعات و تجربه‌های روزانه است. بعضی از خاطرات ممکن است در قالب تصاویر و اتفاقات خواب ظاهر شوند.",
  },
  {
    icon: "mind",
    title: "بازتاب احساسات",
    text: "هیجان‌ها و دغدغه‌های ذهنی گاهی در محتوای خواب بازتاب پیدا می‌کنند. احساس ترس، شادی، دلتنگی یا اضطراب ممکن است با تصاویر مختلف همراه شود.",
  },
  {
    icon: "sparkles",
    title: "ترکیب و بازسازی ذهنی",
    text: "خواب‌ها همیشه روایت‌های منطقی و پیوسته نیستند. ذهن می‌تواند خاطرات، تصاویر و تجربه‌های متفاوت را به شکل‌هایی تازه و غیرمنتظره کنار هم قرار دهد.",
  },
];

export default function DreamHubPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "تعبیر خواب" }]}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/tabir-khab",
        })}
      />

      <div className="nv-page nv-page--dream nv-dh">
        <header className="nv-dh-hero">
          <p className="nv-dh-eyebrow">
            <span aria-hidden="true">✦</span>
            دنیای خواب و نمادها
          </p>

          <h1 className="nv-dh-title">خواب‌هایت را از زاویه‌ای تازه بخوان</h1>

          <p className="nv-dh-lead">
            گاهی یک خواب، تصویری از احساسات، خاطرات و اتفاقات روزمره‌ی ماست. در
            نیلوا‌مون می‌توانی خواب خودت را با کمک هوش مصنوعی بررسی کنی یا در
            میان نمادهای گوناگون کتابخانه جست‌وجو کنی.
          </p>

          <ul className="nv-dh-meta">
            <li>فارسی و راست‌به‌چپ</li>
            <li>بدون حساب کاربری</li>
            <li>دو مسیر مستقل</li>
          </ul>
        </header>

        <div className="nv-dh-cards">
          <Link href="/tabir-khab/ai" className="nv-dh-card nv-dh-card--ai">
            <span className="nv-dh-card__media" aria-hidden="true" />
            <span className="nv-dh-card__shine" aria-hidden="true" />

            <span className="nv-dh-card__body">
              <span className="nv-dh-card__top">
                <span className="nv-dh-card__badge">تجربه‌ی گفت‌وگو</span>
                <span className="nv-dh-card__icon" aria-hidden="true">
                  <SectionIcon name="sparkles" size={20} />
                </span>
              </span>

              <span className="nv-dh-card__title">
                تعبیر خواب با هوش مصنوعی
              </span>

              <span className="nv-dh-card__text">
                خوابت را با کلمات خودت بنویس. همراه هوشمند نیلوا‌مون نمادهای
                اصلی را بررسی می‌کند و برداشت‌های احتمالی را در قالب پاسخی منظم
                و قابل‌فهم به تو ارائه می‌دهد.
              </span>

              <span className="nv-dh-card__points">
                {AI_POINTS.map((point) => (
                  <span key={point} className="nv-dh-point">
                    {point}
                  </span>
                ))}
              </span>

              <span className="nv-dh-card__cta">
                شروع گفت‌وگو
                <span aria-hidden="true">←</span>
              </span>
            </span>
          </Link>

          <Link
            href="/tabir-khab/library"
            className="nv-dh-card nv-dh-card--library"
          >
            <span className="nv-dh-card__media" aria-hidden="true" />
            <span className="nv-dh-card__shine" aria-hidden="true" />

            <span className="nv-dh-card__body">
              <span className="nv-dh-card__top">
                <span className="nv-dh-card__badge">مرجع نمادها</span>
                <span className="nv-dh-card__icon" aria-hidden="true">
                  <SectionIcon name="book" size={20} />
                </span>
              </span>

              <span className="nv-dh-card__title">کتابخانه‌ی تعبیر خواب</span>

              <span className="nv-dh-card__text">
                در میان نمادهای خواب جست‌وجو کن، از حروف الفبای فارسی شروع کن و
                برداشت‌های مختلف درباره‌ی هر نماد را بخوان.
              </span>

              <span className="nv-dh-card__points">
                {LIBRARY_POINTS.map((point) => (
                  <span key={point} className="nv-dh-point">
                    {point}
                  </span>
                ))}
              </span>

              <span className="nv-dh-card__cta">
                ورود به کتابخانه
                <span aria-hidden="true">←</span>
              </span>
            </span>
          </Link>
        </div>

        <section className="nv-dh-mind" aria-labelledby="nv-dh-mind-title">
          <header className="nv-dh-mind__head">
            <p className="nv-dh-mind__eyebrow">خواب و ذهن</p>
            <h2 id="nv-dh-mind-title" className="nv-dh-mind__title">
              چرا خواب می‌بینیم؟
            </h2>
            <p className="nv-dh-mind__lead">
              خواب دیدن بخشی طبیعی از فعالیت مغز در زمان استراحت است. تجربه‌های
              روزانه، خاطرات، هیجان‌ها و حتی دغدغه‌هایی که در طول روز با آن‌ها
              درگیر بوده‌ایم، می‌توانند در شکل‌گیری محتوای خواب نقش داشته باشند.
              به همین دلیل، خواب‌ها گاهی ترکیبی از اتفاقات آشنا و تصاویر عجیب و
              غیرمنتظره‌اند.
            </p>
          </header>

          <div className="nv-dh-mind__grid">
            {MIND_CARDS.map((item) => (
              <article key={item.title} className="nv-dh-mind__item">
                <span className="nv-dh-mind__icon" aria-hidden="true">
                  <SectionIcon name={item.icon} size={19} />
                </span>
                <h3 className="nv-dh-mind__item-title">{item.title}</h3>
                <p className="nv-dh-mind__text">{item.text}</p>
              </article>
            ))}
          </div>

          <p className="nv-dh-mind__closing">
            به همین دلیل، برای بررسی یک خواب بهتر است علاوه بر نمادهای آن، به
            احساسات و شرایط زندگی خودمان هم توجه کنیم.
          </p>
        </section>
      </div>
    </FortunePageShell>
  );
}
