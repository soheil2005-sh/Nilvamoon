import Link from "next/link";
import { notFound } from "next/navigation";

import DreamAlphabet from "./DreamAlphabet";
import DreamPagination from "./DreamPagination";
import DreamSymbolGrid from "./DreamSymbolGrid";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { SectionBanner, SectionEmpty } from "@/components/sections/SectionParts";
import {
  dreamLetters,
  dreamPageHref,
  getDreamLetter,
  paginateDreamItems,
  symbolsByLetter,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

/**
 * آرشیو یک حرف.
 * صفحه‌ی اول و صفحه‌های بعدی همین جزء را با شماره‌ی متفاوت صدا می‌زنند؛
 * بنابراین هیچ صفحه‌ی دستی برای حرف‌ها ساخته نمی‌شود.
 */
export default function DreamLetterArchive({
  letterSlug,
  page,
}: {
  letterSlug: string;
  page: number;
}) {
  const letter = getDreamLetter(letterSlug);

  if (!letter) notFound();

  const symbols = symbolsByLetter(letter.letter);
  const catalog = paginateDreamItems(symbols, page);

  /* صفحه‌ی بیرون از بازه نباید رندر شود. */
  if (catalog.page !== page) notFound();

  const basePath = `/tabir-khab/library/letter/${letter.slug}`;
  const path = dreamPageHref(basePath, page);
  const index = dreamLetters.findIndex((item) => item.slug === letter.slug);
  const previousLetter = index > 0 ? dreamLetters[index - 1] : null;
  const nextLetter =
    index >= 0 && index < dreamLetters.length - 1
      ? dreamLetters[index + 1]
      : null;

  const pageLabel =
    page > 1
      ? ` · صفحه‌ی ${faNumber(page)} از ${faNumber(catalog.totalPages)}`
      : "";

  const title = `تعبیر خواب با حرف «${letter.letter}»`;
  const description = symbols.length
    ? `تعبیر خواب نمادهایی که با حرف «${letter.letter}» شروع می‌شوند؛ ${faNumber(
        symbols.length
      )} نماد در کتابخانه‌ی نیلوا‌مون، حداکثر ۱۰ نماد در هر صفحه.`
    : `آرشیو کتابخانه‌ی تعبیر خواب نیلوا‌مون برای حرف «${letter.letter}»؛ این حرف هنوز نمادی ندارد.`;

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
          { name: `حرف ${letter.letter}`, path },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: title,
          description,
          path,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--dream">
        <SectionBanner
          eyebrow={`کتابخانه‌ی تعبیر خواب · ${faNumber(symbols.length)} نماد${pageLabel}`}
          title={`تعبیر خواب با حرف «${letter.letter}»`}
          lead={
            symbols.length > 0
              ? `همه‌ی نمادهایی که با حرف «${letter.letter}» شروع می‌شوند، به ترتیب الفبا. هر نماد صفحه‌ی مستقل خودش را دارد و در هر صفحه حداکثر ۱۰ نماد نمایش داده می‌شود.`
              : `این حرف هنوز نمادی در کتابخانه ندارد؛ با آماده شدن نمادهای معتبر، همین صفحه پُر می‌شود.`
          }
        />

        <DreamAlphabet activeLetter={letter.letter} />

        {symbols.length === 0 ? (
          <SectionEmpty
            icon="book"
            title={`برای حرف «${letter.letter}» هنوز نمادی ثبت نشده`}
            description="کتابخانه به‌تدریج کامل می‌شود. حرف دیگری را امتحان کن یا خوابت را برای تعبیر با هوش مصنوعی بنویس."
          >
            <Link href="/tabir-khab/ai" className="nv-button nv-button--primary">
              نوشتن خواب
            </Link>
          </SectionEmpty>
        ) : (
          <>
            <p className="nv-dl-toolbar__count">
              نمایش <b>{faNumber(catalog.from)}</b> تا <b>{faNumber(catalog.to)}</b>{" "}
              از <b>{faNumber(catalog.total)}</b> نماد
            </p>

            <DreamSymbolGrid symbols={catalog.items} />

            <DreamPagination
              page={catalog.page}
              totalPages={catalog.totalPages}
              total={catalog.total}
              from={catalog.from}
              to={catalog.to}
              basePath={basePath}
              label={`صفحه‌بندی نمادهای حرف ${letter.letter}`}
            />
          </>
        )}

        <Link href="/tabir-khab/library" className="nv-dl-back">
          <span aria-hidden="true">←</span>
          بازگشت به همه‌ی نمادهای کتابخانه
        </Link>

        <nav className="nv-pager" aria-label="حروف مجاور">
          {previousLetter ? (
            <Link
              href={`/tabir-khab/library/letter/${previousLetter.slug}`}
              className="nv-pager__link"
            >
              <span aria-hidden="true">→</span>
              <span>
                <small>حرف قبل</small>
                <strong>{previousLetter.letter}</strong>
              </span>
            </Link>
          ) : (
            <span />
          )}

          {nextLetter ? (
            <Link
              href={`/tabir-khab/library/letter/${nextLetter.slug}`}
              className="nv-pager__link nv-pager__link--next"
            >
              <span>
                <small>حرف بعد</small>
                <strong>{nextLetter.letter}</strong>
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
