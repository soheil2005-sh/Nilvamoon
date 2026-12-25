import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import AtlasSymbolCard from "@/components/atlas/AtlasSymbolCard";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { SectionHeading, SectionNote } from "@/components/sections/SectionParts";
import {
  ATLAS_CATEGORIES,
  ATLAS_DREAM_LIBRARY_CTA,
  ATLAS_DREAM_LIBRARY_TEXT,
  ATLAS_DREAM_LIBRARY_TITLE,
  ATLAS_EYEBROW,
  ATLAS_GUIDE,
  ATLAS_INTRO,
  ATLAS_PAGE_DESCRIPTION,
  ATLAS_PAGE_TITLE,
  getAtlasSymbolsByCategory,
  type AtlasCategorySlug,
} from "@/data/atlas";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

import "./atlas.css";

const TITLE = ATLAS_PAGE_TITLE;
const DESCRIPTION = ATLAS_PAGE_DESCRIPTION;

const CATEGORY_GLYPHS: Record<AtlasCategorySlug, ReactNode> = {
  dream: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7Z" />
      <path d="M17 5.5l.7 1.8 1.8.7-1.8.7L17 10.5l-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
    </svg>
  ),
  tarot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="10" height="14" rx="2" />
      <path d="M8.5 4.5h9A2.5 2.5 0 0 1 20 7v10.5" />
      <path d="M9 11.5l1.2 2.2 2.3.3-1.7 1.6.4 2.3-2.2-1.1-2.2 1.1.4-2.3-1.7-1.6 2.3-.3L9 11.5Z" />
    </svg>
  ),
  ancient: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 9.2 12 4l8.5 5.2" />
      <path d="M5.5 9.5v9.3M9.5 9.5v9.3M14.5 9.5v9.3M18.5 9.5v9.3" />
      <path d="M3.5 20h17" />
      <circle cx="12" cy="7.4" r="1.1" />
    </svg>
  ),
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/atlas" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/atlas",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/atlas/atlas-dream-hero.webp",
        alt: "چشم‌انداز رؤیایی دریاچه‌ای آرام در شب پرستاره برای اطلس نمادهای نیلوا‌مون",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/atlas/atlas-dream-hero.webp"],
  },
};

export default function AtlasPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "اطلس نمادها" }]}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "اطلس نمادها", path: "/atlas" },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/atlas",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--atlas">
        <header className="nv-atlas-hero" aria-labelledby="atlas-page-title">
          <span className="nv-atlas-hero__orb nv-atlas-hero__orb--a" aria-hidden="true" />
          <span className="nv-atlas-hero__orb nv-atlas-hero__orb--b" aria-hidden="true" />

          <div className="nv-atlas-hero__inner">
            <p className="nv-atlas-hero__eyebrow">
              <span aria-hidden="true">✦</span>
              {ATLAS_EYEBROW}
              <span aria-hidden="true">✦</span>
            </p>

            <h1 id="atlas-page-title" className="nv-atlas-hero__title">
              {ATLAS_PAGE_TITLE}
            </h1>

            <p className="nv-atlas-hero__lead">{ATLAS_INTRO}</p>

            <div className="nv-atlas-hero__guide">
              <strong>راهنمای استفاده</strong>
              <p>{ATLAS_GUIDE}</p>
            </div>
          </div>
        </header>

        <nav className="nv-atlas-cats" aria-label="دسته‌بندی‌های اطلس">
          {ATLAS_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`#${category.slug}`}
              className="nv-atlas-catcard"
              data-category={category.slug}
            >
              <span className="nv-atlas-catcard__icon" aria-hidden="true">
                {CATEGORY_GLYPHS[category.slug]}
              </span>

              <span className="nv-atlas-catcard__title">{category.title}</span>
              <span className="nv-atlas-catcard__text">
                {category.shortDescription}
              </span>

              <span className="nv-atlas-catcard__more">
                دیدن این دسته
                <span aria-hidden="true">←</span>
              </span>
            </Link>
          ))}
        </nav>

        {ATLAS_CATEGORIES.map((category) => {
          const symbols = getAtlasSymbolsByCategory(category.slug);

          return (
            <section
              key={category.slug}
              id={category.slug}
              className="nv-atlas-section"
              data-category={category.slug}
              aria-labelledby={`atlas-${category.slug}-title`}
            >
              <SectionHeading
                eyebrow={category.title}
                title={category.heading}
                lead={category.intro}
                id={`atlas-${category.slug}-title`}
              />

              <figure className="nv-atlas-banner">
                <Image
                  src={category.heroImage}
                  alt={category.heroImageAlt}
                  fill
                  sizes="(max-width: 1200px) 94vw, 1120px"
                  className="nv-atlas-banner__img"
                />
                <span className="nv-atlas-banner__veil" aria-hidden="true" />
                <figcaption className="nv-atlas-banner__panel">
                  <span className="nv-atlas-banner__mark" aria-hidden="true">
                    ✦
                  </span>
                  <h3 className="nv-atlas-banner__title">{category.title}</h3>
                </figcaption>
              </figure>

              <ul className="nv-atlas-grid">
                {symbols.map((symbol) => (
                  <li key={symbol.slug}>
                    <AtlasSymbolCard symbol={symbol} />
                  </li>
                ))}
              </ul>

              <div className="nv-atlas-section__note">
                <SectionNote title={category.disclaimerTitle} tone="soft">
                  <p>{category.disclaimer}</p>
                </SectionNote>
              </div>
            </section>
          );
        })}

        <section
          id="dream-library"
          className="nv-atlas-library"
          aria-labelledby="atlas-library-title"
        >
          <div className="nv-atlas-library__body">
            <p className="nv-atlas-library__eyebrow">
              <span aria-hidden="true">✦</span>
              کتابخانه‌ی تعبیر خواب
            </p>
            <h2 id="atlas-library-title" className="nv-atlas-library__title">
              {ATLAS_DREAM_LIBRARY_TITLE}
            </h2>
            <p className="nv-atlas-library__text">
              {ATLAS_DREAM_LIBRARY_TEXT}
            </p>
          </div>

          <Link href="/tabir-khab/library" className="nv-atlas-library__cta">
            {ATLAS_DREAM_LIBRARY_CTA}
            <span aria-hidden="true">←</span>
          </Link>
        </section>
      </div>
    </FortunePageShell>
  );
}
