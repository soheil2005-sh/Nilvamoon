import Link from "next/link";
import { notFound } from "next/navigation";

import DreamAlphabet from "./DreamAlphabet";
import DreamPagination from "./DreamPagination";
import DreamSymbolGrid from "./DreamSymbolGrid";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { SectionBanner, SectionEmpty } from "@/components/sections/SectionParts";
import {
  dreamCategories,
  dreamPageHref,
  paginateDreamItems,
  symbolsByCategory,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

/** آرشیو یک موضوع از کتابخانه‌ی تعبیر خواب. */
export default function DreamCategoryArchive({
  categorySlug,
  page,
}: {
  categorySlug: string;
  page: number;
}) {
  const category = dreamCategories.find((item) => item.slug === categorySlug);

  if (!category) notFound();

  const symbols = symbolsByCategory(category.slug);
  const catalog = paginateDreamItems(symbols, page);

  if (catalog.page !== page) notFound();

  const basePath = `/tabir-khab/library/category/${category.slug}`;
  const path = dreamPageHref(basePath, page);
  const title = `تعبیر خواب ${category.title}`;
  const description = symbols.length
    ? `نمادهای خواب مرتبط با ${category.title} در کتابخانه‌ی نیلوا‌مون؛ ${faNumber(
        symbols.length
      )} نماد، حداکثر ۱۰ نماد در هر صفحه.`
    : `آرشیو ${category.title} در کتابخانه‌ی تعبیر خواب نیلوا‌مون؛ این موضوع هنوز نمادی ندارد.`;

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "کتابخانه", href: "/tabir-khab/library" },
        { label: category.title },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
          { name: "کتابخانه", path: "/tabir-khab/library" },
          { name: category.title, path },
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
          eyebrow={`کتابخانه‌ی تعبیر خواب · ${faNumber(symbols.length)} نماد`}
          title={title}
          lead={
            symbols.length > 0
              ? `نمادهای موضوع «${category.title}» به ترتیب الفبا. در هر صفحه حداکثر ۱۰ نماد نمایش داده می‌شود.`
              : "ساختار این موضوع آماده است و نمادهای معتبر به‌تدریج به آن اضافه می‌شوند."
          }
        />

        {symbols.length === 0 ? (
          <SectionEmpty
            icon="moon"
            title="این موضوع هنوز نمادی ندارد"
            description="ساختار دسته‌بندی آماده است و نمادهای معتبر به‌تدریج به آن اضافه می‌شوند."
          >
            <Link href="/tabir-khab/library" className="nv-button">
              بازگشت به کتابخانه
            </Link>
          </SectionEmpty>
        ) : (
          <>
            <DreamSymbolGrid symbols={catalog.items} />

            <DreamPagination
              page={catalog.page}
              totalPages={catalog.totalPages}
              total={catalog.total}
              from={catalog.from}
              to={catalog.to}
              basePath={basePath}
              label={`صفحه‌بندی نمادهای ${category.title}`}
            />
          </>
        )}

        <DreamAlphabet />

        <ul className="nv-dl-cats" aria-label="موضوع‌های دیگر">
          {dreamCategories
            .filter((item) => item.slug !== category.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/tabir-khab/library/category/${item.slug}`}
                  className="nv-dl-cat"
                >
                  {item.title}
                  <i>{faNumber(symbolsByCategory(item.slug).length)}</i>
                </Link>
              </li>
            ))}
        </ul>

        <Link href="/tabir-khab/library" className="nv-dl-back">
          <span aria-hidden="true">←</span>
          بازگشت به همه‌ی نمادهای کتابخانه
        </Link>
      </div>
    </FortunePageShell>
  );
}
