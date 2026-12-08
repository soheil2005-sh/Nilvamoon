import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import DreamAlphabet from "@/components/dream/DreamAlphabet";
import JsonLd from "@/components/sections/JsonLd";
import { SectionBanner, SectionEmpty } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  dreamLetters,
  getDreamLetter,
  symbolsByLetter,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ letter: string }>;
};

export function generateStaticParams() {
  return dreamLetters.map((letter) => ({ letter: letter.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { letter: slug } = await params;
  const letter = getDreamLetter(slug);

  if (!letter) return {};

  const title = `تعبیر خواب نمادهای حرف «${letter.letter}»`;

  return {
    title,
    description: `نمادهای خواب که با حرف «${letter.letter}» شروع می‌شوند؛ فهرست تعبیرهای کتابخانه‌ی نیلوا‌مون و امکان جست‌وجو در نمادها.`,
    alternates: { canonical: `/tabir-khab/library/letter/${letter.slug}` },
  };
}

export default async function DreamLetterPage({ params }: PageProps) {
  const { letter: slug } = await params;
  const letter = getDreamLetter(slug);

  if (!letter) notFound();

  const symbols = symbolsByLetter(letter.letter);
  const index = dreamLetters.findIndex((item) => item.slug === letter.slug);
  const previous = index > 0 ? dreamLetters[index - 1] : null;
  const next = index < dreamLetters.length - 1 ? dreamLetters[index + 1] : null;

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "کتابخانه", href: "/tabir-khab/library" },
        { label: `حرف ${letter.letter}` },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
          { name: "کتابخانه", path: "/tabir-khab/library" },
          {
            name: `حرف ${letter.letter}`,
            path: `/tabir-khab/library/letter/${letter.slug}`,
          },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: `نمادهای خواب با حرف ${letter.letter}`,
          description: `فهرست نمادهای خواب با حرف ${letter.letter} در کتابخانه‌ی تعبیر خواب نیلوا‌مون.`,
          path: `/tabir-khab/library/letter/${letter.slug}`,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--dream">
        <SectionBanner
          eyebrow={`کتابخانه‌ی تعبیر خواب · ${faNumber(symbols.length)} نماد`}
          title={`نمادهایی که با «${letter.letter}» شروع می‌شوند`}
          lead={
            symbols.length > 0
              ? "هر نماد صفحه‌ی مستقل خودش را دارد؛ یکی را انتخاب کن و تعبیرش را بخوان."
              : "این حرف هنوز نمادی در کتابخانه ندارد؛ با آماده شدن تعبیرهای معتبر، همین صفحه پُر می‌شود."
          }
        />

        {symbols.length === 0 ? (
          <SectionEmpty
            icon="book"
            title={`برای حرف «${letter.letter}» هنوز تعبیری ثبت نشده`}
            description="کتابخانه به‌تدریج و از منابع مشخص تکمیل می‌شود. می‌توانی حرف دیگری را امتحان کنی یا خوابت را برای تعبیر با هوش مصنوعی بنویسی."
          >
            <Link href="/tabir-khab#dream-ai" className="nv-button nv-button--primary">
              نوشتن خواب
            </Link>
          </SectionEmpty>
        ) : (
          <ul className="nv-index">
            {symbols.map((symbol) => (
              <li key={symbol.slug}>
                <Link
                  href={`/tabir-khab/library/symbol/${symbol.slug}`}
                  className="nv-index__item"
                >
                  <span className="nv-index__letter" aria-hidden="true">
                    {symbol.letter}
                  </span>
                  <span className="nv-index__body">
                    <strong>{symbol.term}</strong>
                    <small>{symbol.summary}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <DreamAlphabet activeLetter={letter.letter} />

        <nav className="nv-pager" aria-label="حروف مجاور">
          {previous ? (
            <Link href={`/tabir-khab/library/letter/${previous.slug}`} className="nv-pager__link">
              <span aria-hidden="true">→</span>
              <span>
                <small>حرف قبل</small>
                <strong>{previous.letter}</strong>
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link href={`/tabir-khab/library/letter/${next.slug}`} className="nv-pager__link nv-pager__link--next">
              <span>
                <small>حرف بعد</small>
                <strong>{next.letter}</strong>
              </span>
              <span aria-hidden="true">←</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </FortunePageShell>
  );
}
