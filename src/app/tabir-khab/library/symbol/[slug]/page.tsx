import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import SectionIcon from "@/components/sections/SectionIcon";
import {
  dreamSymbolSections,
  dreamSymbolHeading,
  dreamSymbolName,
  dreamSymbolCardTitle,
  dreamSymbolDescription,
  dreamSymbols,
  dreamImageSrc,
  dreamCategoryTitle,
  getDreamLetterByChar,
  getDreamSymbol,
  isPublishedDreamSymbol,
  relatedDreamSymbols,
  symbolNeighbours,
  type DreamSymbol,
  type DreamSectionKey,
} from "@/data/dream-library";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

/**
 * مقاله‌ی یک نماد خواب.
 * بخش‌ها فقط وقتی رندر می‌شوند که متن تأییدشده داشته باشند. مقاله‌ی
 * ناتمام «پیش‌نویس» می‌ماند، noindex است و در نقشه‌ی سایت نمی‌آید.
 */

function faDate(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(date);
}

function SymbolCard({ symbol }: { symbol: DreamSymbol }) {
  const name = dreamSymbolName(symbol);

  return (
    <Link
      href={`/tabir-khab/library/symbol/${symbol.slug}`}
      className="nv-dl-related__item"
    >
      <span className="nv-dl-related__thumb">
        <Image
          src={dreamImageSrc(symbol)}
          alt={`تصویر نماد ${name}`}
          fill
          sizes="54px"
        />
      </span>
      <span className="nv-dl-related__body">
        <span className="nv-dl-related__name">{name}</span>
        <span className="nv-dl-related__cat">
          {dreamCategoryTitle(symbol.category)}
        </span>
      </span>
    </Link>
  );
}

function SectionBody({ content }: { content: NonNullable<DreamSymbol["sections"]>[DreamSectionKey] }) {
  if (!content) return null;

  return (
    <div className="nv-dl-prose">
      {content.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      {content.scenarios?.length ? (
        <ul className="nv-dl-scenarios">
          {content.scenarios.map((scenario) => (
            <li key={scenario.title} className="nv-dl-scenario">
              <p className="nv-dl-scenario__title">{scenario.title}</p>
              <p>{scenario.text}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {content.references?.length ? (
        <ul className="nv-dl-refs">
          {content.references.map((reference) => (
            <li key={reference.title}>
              {reference.title}
              {reference.note ? <small>{reference.note}</small> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const symbol = getDreamSymbol(slug);

  if (!symbol) return {};

  const title = dreamSymbolCardTitle(symbol);
  const description = dreamSymbolDescription(symbol);
  const image = dreamImageSrc(symbol);
  const path = `/tabir-khab/library/symbol/${symbol.slug}`;
  const published = isPublishedDreamSymbol(symbol);

  return {
    title,
    description,
    alternates: { canonical: path },
    robots: published ? undefined : { index: false, follow: true },
    openGraph: {
      title,
      description,
      url: path,
      locale: "fa_IR",
      type: "article",
      images: [
        { url: image, alt: `تصویر نماد ${dreamSymbolName(symbol)}` },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/**
 * Next.js 16 با Turbopack در ناوبری فوری، داده‌ی مسیر (params) را باید
 * داخل مرز Suspense بخواند. برای همین خواندن پارامتر به کامپوننت فرزند
 * منتقل شده و همین صفحه فقط مرز و fallback را می‌سازد.
 */
export default function DreamSymbolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<SymbolPageFallback />}>
      <DreamSymbolContent params={params} />
    </Suspense>
  );
}

function SymbolPageFallback() {
  return (
    <div className="nv-page nv-page--dream" aria-busy="true">
      <div className="nv-dl-article">
        <div className="nv-dl-skeleton">
          <span className="nv-dl-skeleton__media" />
          <span className="nv-dl-skeleton__line nv-dl-skeleton__line--title" />
          <span className="nv-dl-skeleton__line" />
          <span className="nv-dl-skeleton__line nv-dl-skeleton__line--short" />
          <span className="nv-sr-only">در حال بارگذاری نماد…</span>
        </div>
      </div>
    </div>
  );
}

async function DreamSymbolContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const symbol = getDreamSymbol(slug);

  if (!symbol) notFound();

  const name = dreamSymbolName(symbol);
  const heading = dreamSymbolHeading(symbol);
  const letter = getDreamLetterByChar(symbol.letter);
  const path = `/tabir-khab/library/symbol/${symbol.slug}`;
  const sections = dreamSymbolSections(symbol);
  const published = isPublishedDreamSymbol(symbol);
  const updated = faDate(symbol.updatedAt ?? symbol.publishedAt);
  const related = relatedDreamSymbols(symbol, 3);
  const { previous, next } = symbolNeighbours(symbol);

  const intro =
    symbol.intro ??
    `این صفحه به نماد «${name}» در کتابخانه‌ی تعبیر خواب نیلوا‌مون اختصاص دارد؛ تصویر نماد، موضوع و نمادهای نزدیکش را می‌بینی. متن تعبیر این نماد هنوز منتشر نشده و فقط از منابع بررسی‌شده اضافه می‌شود.`;

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "کتابخانه", href: "/tabir-khab/library" },
        { label: name },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
          { name: "کتابخانه", path: "/tabir-khab/library" },
          { name, path },
        ])}
      />
      {published && symbol.publishedAt ? (
        <JsonLd
          data={articleJsonLd({
            title: heading,
            description: symbol.excerpt ?? intro,
            path,
            publishedAt: symbol.publishedAt,
            updatedAt: symbol.updatedAt,
            image: dreamImageSrc(symbol),
          })}
        />
      ) : null}

      <div className="nv-page nv-page--dream">
        <article className="nv-dl-article">
          <header className="nv-dl-hero">
            <div className="nv-dl-hero__media">
              <Image
                src={dreamImageSrc(symbol)}
                alt={`تصویر نماد ${name}`}
                fill
                priority
                sizes="(max-width: 859px) 92vw, 520px"
                className="nv-dl-hero__img"
              />
              <span className="nv-dl-hero__veil" aria-hidden="true" />
              <span className="nv-dl-hero__tag">
                {published ? "مقاله‌ی منتشرشده" : "در حال آماده‌سازی"}
              </span>
            </div>

            <div className="nv-dl-hero__body">
              <div className="nv-dl-hero__labels">
                <Link
                  href={`/tabir-khab/library/category/${symbol.category}`}
                  className="nv-dl-hero__label"
                >
                  {dreamCategoryTitle(symbol.category)}
                </Link>
                {letter ? (
                  <Link
                    href={`/tabir-khab/library/letter/${letter.slug}`}
                    className="nv-dl-hero__label"
                  >
                    حرف {letter.letter}
                  </Link>
                ) : null}
              </div>

              <h1 className="nv-dl-hero__title">{heading}</h1>
              <p className="nv-dl-hero__lead">{intro}</p>

              <ul className="nv-dl-hero__facts">
                <li>
                  موضوع: <b>{dreamCategoryTitle(symbol.category)}</b>
                </li>
                <li>
                  حرف: <b>{symbol.letter}</b>
                </li>
                <li>
                  وضعیت:{" "}
                  <b>{published ? "منتشرشده" : "در حال آماده‌سازی"}</b>
                </li>
                {updated ? (
                  <li>
                    آخرین به‌روزرسانی: <b>{updated}</b>
                  </li>
                ) : null}
              </ul>

              <div className="nv-dl-hero__actions">
                <Link
                  href="/tabir-khab/ai"
                  className="nv-button nv-button--primary"
                >
                  تعبیر خواب دیگری را بررسی کن
                  <SectionIcon name="arrow" size={16} />
                </Link>
              </div>
            </div>
          </header>

          <div className="nv-dl-layout">
            <div className="nv-dl-main">
              {!published ? (
                <div className="nv-dl-draft">
                  <span className="nv-dl-draft__badge">
                    <span aria-hidden="true">✦</span>
                    پیش‌نویس
                  </span>
                  <h2 className="nv-dl-draft__title">
                    متن تعبیر «{name}» هنوز منتشر نشده است
                  </h2>
                  <p className="nv-dl-draft__text">
                    این صفحه آماده است و ساختار کامل مقاله را دارد، اما تعبیر،
                    نقل‌قول و ارجاع فقط پس از بررسی منبع اضافه می‌شود. تا آن
                    زمان هیچ متنی برای پر کردن صفحه ساخته نمی‌شود.
                  </p>

                  <ul className="nv-dl-draft__list">
                    {[
                      "تعبیر کلی نماد",
                      "منابع کلاسیک فارسی و اسلامی",
                      "تفسیرگران تاریخی غربی",
                      "حالت‌ها و جزئیات مختلف خواب",
                      "نگاه روان‌شناختی امروز",
                      "منابع و ارجاع‌ها",
                    ].map((item) => (
                      <li key={item}>
                        <span aria-hidden="true">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {sections.map((section) => (
                <section
                  key={section.key}
                  id={section.key}
                  className="nv-dl-section-block"
                >
                  <h2 className="nv-dl-section-block__title">
                    {section.title}
                  </h2>
                  <SectionBody content={section.content} />
                </section>
              ))}

            </div>

            {sections.length >= 3 ? (
              <aside className="nv-dl-aside">
                <div className="nv-dl-toc">
                  <p className="nv-dl-toc__title">در این صفحه</p>
                  <ul className="nv-dl-toc__list">
                    {sections.map((section) => (
                      <li key={section.key}>
                        <a
                          href={`#${section.key}`}
                          className="nv-dl-toc__link"
                        >
                          {section.shortTitle}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            ) : null}
          </div>

          {related.length > 0 ? (
            <section className="nv-dl-related" aria-labelledby="dream-related-title">
              <h2 id="dream-related-title" className="nv-dl-related__title">
                نمادهای مرتبط
              </h2>
              <div className="nv-dl-related__grid">
                {related.map((item) => (
                  <SymbolCard key={item.slug} symbol={item} />
                ))}
              </div>
            </section>
          ) : null}

          <nav className="nv-dl-steps" aria-label="نمادهای قبلی و بعدی">
            {previous ? (
              <Link
                href={`/tabir-khab/library/symbol/${previous.slug}`}
                className="nv-dl-step"
              >
                <span className="nv-dl-step__arrow" aria-hidden="true">
                  →
                </span>
                <span className="nv-dl-step__body">
                  <small>نماد قبلی</small>
                  <strong>{dreamSymbolName(previous)}</strong>
                </span>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link
                href={`/tabir-khab/library/symbol/${next.slug}`}
                className="nv-dl-step nv-dl-step--next"
              >
                <span className="nv-dl-step__body">
                  <small>نماد بعدی</small>
                  <strong>{dreamSymbolName(next)}</strong>
                </span>
                <span className="nv-dl-step__arrow" aria-hidden="true">
                  ←
                </span>
              </Link>
            ) : null}
          </nav>

          <div className="nv-dl-actions">
            {letter ? (
              <Link href={`/tabir-khab/library/letter/${letter.slug}`}>
                بازگشت به فهرست نمادها
              </Link>
            ) : null}
            <Link href="/tabir-khab/library">بازگشت به کتابخانه‌ی تعبیر خواب</Link>
            <Link href="/tabir-khab/ai" className="is-strong">
              تعبیر خواب دیگری را بررسی کن
            </Link>
          </div>

        </article>
      </div>
    </FortunePageShell>
  );
}

/* مسیر همه‌ی نمادهای فهرست، در زمان ساخت آماده می‌شود. */
export function generateStaticParams() {
  return dreamSymbols.map((symbol) => ({ slug: symbol.slug }));
}
