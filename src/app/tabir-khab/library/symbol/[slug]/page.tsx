import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/sections/JsonLd";
import { SectionNote, SectionTrail } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  dreamCategories,
  dreamLetters,
  getDreamSymbol,
  relatedDreamSymbols,
} from "@/data/dream-library";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

/* مسیر بدون محتوای منتشرشده به‌صورت درخواستی رندر می‌شود. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

/* بدون نماد ثبت‌شده، مسیر به‌صورت درخواستی رندر می‌شود. */

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const symbol = getDreamSymbol(slug);

  if (!symbol) return {};

  return {
    title: `تعبیر خواب ${symbol.term} | کتابخانه‌ی نیلوا‌مون`,
    description: symbol.summary,
    alternates: { canonical: `/tabir-khab/library/symbol/${symbol.slug}` },
  };
}

export default async function DreamSymbolPage({ params }: PageProps) {
  const { slug } = await params;
  const symbol = getDreamSymbol(slug);

  if (!symbol) notFound();

  const letter = dreamLetters.find((item) => item.letter === symbol.letter);

  const category = dreamCategories.find((item) => item.slug === symbol.category);
  const related = relatedDreamSymbols(symbol);
  const path = `/tabir-khab/library/symbol/${symbol.slug}`;

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "کتابخانه", href: "/tabir-khab/library" },
        { label: symbol.term },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
          { name: "کتابخانه", path: "/tabir-khab/library" },
          { name: symbol.term, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: `تعبیر خواب ${symbol.term}`,
          description: symbol.summary,
          path,
          publishedAt: symbol.publishedAt,
          updatedAt: symbol.updatedAt,
        })}
      />

      <div className="nv-page nv-page--dream">
        <article className="nv-article">
          <header className="nv-article__head">
            <div className="nv-badges">
              {category && (
                <Link
                  href={`/tabir-khab/library/category/${category.slug}`}
                  className="nv-badge"
                >
                  {category.title}
                </Link>
              )}
              {letter && (
                <Link
                  href={`/tabir-khab/library/letter/${letter.slug}`}
                  className="nv-badge"
                >
                  حرف {letter.letter}
                </Link>
              )}
            </div>

            <h1 className="nv-article__title">تعبیر خواب {symbol.term}</h1>
            <p className="nv-article__summary">{symbol.summary}</p>
          </header>

          <div className="nv-prose nv-prose--article">
            {symbol.interpretation.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {symbol.source && (
            <p className="nv-source">منبع: {symbol.source}</p>
          )}

          <SectionNote title="نحوه‌ی خواندن این تعبیر">
            <p>
              تعبیرها جنبه‌ی فرهنگی و الهام‌بخش دارند و پیش‌بینی قطعی نیستند.
              معنی یک نماد به بستر خواب، احساس تو و جزئیات دیگر بستگی دارد؛
              اگر خواب ناراحت‌کننده‌ای تکرار می‌شود، گفت‌وگو با متخصص کمک
              بیشتری می‌کند.
            </p>
          </SectionNote>
        </article>

        {related.length > 0 && (
          <SectionTrail
            title="نمادهای مرتبط"
            items={related.map((item) => ({
              label: "نماد",
              title: item.term,
              description: item.summary,
              href: `/tabir-khab/library/symbol/${item.slug}`,
            }))}
          />
        )}
      </div>
    </FortunePageShell>
  );
}
