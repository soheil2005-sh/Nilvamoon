import Image from "next/image";
import Link from "next/link";

import { faNumber } from "@/lib/calendar";
import PsychIcon from "./PsychIcon";

export default function PsychologyCategoryHero({
  category,
  articleCount = 0,
}: {
  category: {
    slug: string;
    image?: string;
    imageAlt?: string;
    imagePosition?: string;
    title: string;
    short: string;
    tagline?: string;
    h1: string;
    intro: string[];
    icon: string;
  };
  articleCount?: number;
}) {
  return (
    <section className="nv-psyhero" aria-labelledby="psy-hero-title">
      <div className="nv-psyhero__frame">
        {category.image && (
          <Image
            src={category.image}
            alt={category.imageAlt ?? category.title}
            fill
            priority
            sizes="(max-width: 767px) 100vw, (max-width: 1024px) 90vw, 1024px"
            className="nv-psyhero__image"
            style={{ objectPosition: category.imagePosition ?? "50% 40%" }}
          />
        )}

        <span className="nv-psyhero__fade" aria-hidden="true" />
        <span className="nv-psyhero__glint" aria-hidden="true" />

        <div className="nv-psyhero__plaque">
          <span className="nv-psyhero__plaqueIcon" aria-hidden="true">
            <PsychIcon name={category.icon} size={17} strokeWidth={1.7} />
          </span>
          <span className="nv-psyhero__plaqueLabel">کتابخانه روان‌شناسی</span>
          <span className="nv-psyhero__plaqueLine" aria-hidden="true" />
          <span className="nv-psyhero__plaqueTitle">{category.title}</span>
        </div>
      </div>

      <div className="nv-psyhero__panel">
        <div className="nv-psyhero__identity">
          <p className="nv-psyhero__eyebrow">
            <PsychIcon name={category.icon} size={14} strokeWidth={1.8} />
            روان‌شناسی · {category.short}
          </p>

          {articleCount > 0 && (
            <span className="nv-psyhero__chip">
              {faNumber(articleCount)} مقاله در این بخش
            </span>
          )}
        </div>

        <h1 className="nv-psyhero__title" id="psy-hero-title">
          {category.h1}
        </h1>

        {category.tagline && (
          <p className="nv-psyhero__tagline">{category.tagline}</p>
        )}

        <div className="nv-psyhero__desc">
          {category.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="nv-psyhero__text">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="nv-psyhero__meta">
          <Link href="/psychology" className="nv-psyhero__back">
            <span aria-hidden="true">→</span>
            بازگشت به کتابخانه روان‌شناسی
          </Link>
        </div>
      </div>
    </section>
  );
}
