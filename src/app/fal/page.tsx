import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { fortuneCards } from "@/data/fortunes";

export const metadata: Metadata = {
  title: "انواع فال آنلاین؛ حافظ، تاروت، قهوه و بیشتر",
  description:
    "در نیلوا‌مون انواع فال آنلاین را کشف کن؛ از فال حافظ با معنی و تفسیر تا فال تاروت، قهوه، عشق، شمع و فال روزانه.",
  alternates: {
    canonical: "/fal",
  },
};

export default function FortunePage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        {
          label: "فال‌ها",
        },
      ]}
    >
      <div className="fal-landing">
        <section className="fal-hero" aria-labelledby="fal-hero-title">
          <div className="fal-hero__sky" aria-hidden="true">
            <span className="fal-hero__glow fal-hero__glow--a" />
            <span className="fal-hero__glow fal-hero__glow--b" />
            <span className="fal-hero__stars" />
            <span className="fal-hero__spark fal-hero__spark--a" />
            <span className="fal-hero__spark fal-hero__spark--b" />
            <span className="fal-hero__spark fal-hero__spark--c" />
          </div>

          <div className="fal-hero__body">
            <p className="fal-hero__eyebrow">✦ دنیای فال و نمادها ✦</p>

            <h1 id="fal-hero-title" className="fal-hero__title">
              فال مورد علاقه‌ات را انتخاب کن
            </h1>

            <p className="fal-hero__text">
              هر فال، راه متفاوتی برای نگاه کردن به نشانه‌ها و پرسش‌های ذهنی
              توست. تجربه‌ای را که به آن علاقه داری انتخاب کن و وارد دنیای
              مخصوص خودش شو.
            </p>

            <ul className="fal-hero__chips" aria-label="ویژگی‌های فال‌های نیلوا‌مون">
              <li>۹ تجربهٔ مستقل</li>
              <li>بدون ثبت‌نام</li>
              <li>رایگان</li>
            </ul>
          </div>

          <div className="fal-hero__stack" aria-hidden="true">
            <span className="fal-hero__aura" />
            <span className="fal-hero__orbit fal-hero__orbit--a" />
            <span className="fal-hero__orbit fal-hero__orbit--b" />
            <span className="fal-hero__dot fal-hero__dot--a" />
            <span className="fal-hero__dot fal-hero__dot--b" />
            <span className="fal-hero__dot fal-hero__dot--c" />

            <span className="fal-hero__card fal-hero__card--back">✧</span>
            <span className="fal-hero__card fal-hero__card--mid">❖</span>
            <span className="fal-hero__card fal-hero__card--front">
              <span className="fal-hero__card-star">✦</span>
              <span className="fal-hero__card-rule" />
              <span className="fal-hero__card-label">نیلوا‌مون</span>
            </span>
          </div>
        </section>

        <section className="fal-grid" aria-label="انواع فال نیلوا‌مون">
          {fortuneCards.map((fortune, index) => (
            <Link
              key={fortune.href}
              href={fortune.href}
              className="fal-card"
              style={
                {
                  "--tone": fortune.tone,
                  "--i": index,
                } as CSSProperties
              }
            >
              <span className="fal-card__media">
                <Image
                  src={fortune.image}
                  alt={fortune.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 639px) 92vw, (max-width: 1039px) 46vw, 380px"
                  className="fal-card__image"
                />
                <span className="fal-card__veil" aria-hidden="true" />
                <span className="fal-card__num">{fortune.number}</span>
                <span className="fal-card__shine" aria-hidden="true" />
              </span>

              <span className="fal-card__body">
                <span className="fal-card__category">{fortune.category}</span>
                <span className="fal-card__title">{fortune.title}</span>
                <span className="fal-card__desc">{fortune.description}</span>
                <span className="fal-card__cta">
                  ورود به صفحه فال
                  <span aria-hidden="true">←</span>
                </span>
              </span>
            </Link>
          ))}
        </section>
      </div>
    </FortunePageShell>
  );
}
