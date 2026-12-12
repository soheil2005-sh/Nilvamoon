import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import DreamAlphabet from "@/components/dream/DreamAlphabet";
import DreamPagination from "@/components/dream/DreamPagination";
import DreamSymbolGrid from "@/components/dream/DreamSymbolGrid";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { SectionBanner } from "@/components/sections/SectionParts";
import {
  DREAM_PER_PAGE,
  dreamPageNumbers,
  dreamSymbols,
  paginateDreamItems,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ page: string }>;
};

/** صفحه‌ی دوم و بعدِ فهرست کامل کتابخانه. */

export function generateStaticParams() {
  const totalPages = Math.ceil(dreamSymbols.length / DREAM_PER_PAGE);
  const params = dreamPageNumbers(totalPages).map((page) => ({
    page: String(page),
  }));

  return params.length > 0 ? params : [{ page: "2" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { page: pageParam } = await params;
  const page = Number(pageParam);
  const totalPages = Math.max(1, Math.ceil(dreamSymbols.length / DREAM_PER_PAGE));

  if (!Number.isInteger(page) || page < 2) return {};

  /* صفحه‌ی بیرون از بازه ساخته نمی‌شود و نباید ایندکس شود. */
  if (page > totalPages) {
    return { robots: { index: false, follow: true } };
  }

  const title = `کتابخانه‌ی تعبیر خواب — صفحه‌ی ${faNumber(page)}`;
  const description = `صفحه‌ی ${faNumber(page)} از فهرست نمادهای خواب در کتابخانه‌ی نیلوا‌مون؛ ${faNumber(
    dreamSymbols.length
  )} نماد با تصویر و صفحه‌ی مستقل.`;

  return {
    title,
    description,
    alternates: { canonical: `/tabir-khab/library/page/${page}` },
    robots: page > totalPages ? { index: false, follow: true } : undefined,
  };
}

export default async function DreamLibraryPagedPage({ params }: PageProps) {
  const { page: pageParam } = await params;
  const page = Number(pageParam);

  if (!Number.isInteger(page) || page < 2) notFound();

  const catalog = paginateDreamItems(dreamSymbols, page);

  if (catalog.page !== page) notFound();

  const title = `کتابخانه‌ی تعبیر خواب — صفحه‌ی ${faNumber(catalog.page)}`;
  const description = `صفحه‌ی ${faNumber(catalog.page)} از فهرست نمادهای خواب در کتابخانه‌ی نیلوا‌مون.`;

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "کتابخانه", href: "/tabir-khab/library" },
        { label: `صفحه‌ی ${faNumber(catalog.page)}` },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
          { name: "کتابخانه", path: "/tabir-khab/library" },
          {
            name: `صفحه‌ی ${faNumber(catalog.page)}`,
            path: `/tabir-khab/library/page/${catalog.page}`,
          },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: title,
          description,
          path: `/tabir-khab/library/page/${catalog.page}`,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--dream">
        <SectionBanner
          eyebrow={`کتابخانه‌ی تعبیر خواب · صفحه‌ی ${faNumber(
            catalog.page
          )} از ${faNumber(catalog.totalPages)}`}
          title="همه‌ی نمادهای خواب"
          lead="فهرست کامل نمادها به ترتیب الفبا. هر نماد صفحه‌ی مستقل خودش را دارد و در هر صفحه حداکثر ۱۰ نماد نمایش داده می‌شود."
        />

        <DreamAlphabet />

        <DreamSymbolGrid symbols={catalog.items} />

        <DreamPagination
          page={catalog.page}
          totalPages={catalog.totalPages}
          total={catalog.total}
          from={catalog.from}
          to={catalog.to}
          basePath="/tabir-khab/library"
        />

        <Link href="/tabir-khab/library" className="nv-dl-back">
          <span aria-hidden="true">←</span>
          بازگشت به صفحه‌ی اول کتابخانه
        </Link>
      </div>
    </FortunePageShell>
  );
}
