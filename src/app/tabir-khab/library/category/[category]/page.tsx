import type { Metadata } from "next";
import { Suspense } from "react";

import DreamCategoryArchive from "@/components/dream/DreamCategoryArchive";
import {
  dreamCategories,
  symbolsByCategory,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return dreamCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = dreamCategories.find((item) => item.slug === slug);

  if (!category) return {};

  const count = symbolsByCategory(category.slug).length;
  const title = `تعبیر خواب ${category.title}`;
  const description = count
    ? `نمادهای خواب مرتبط با ${category.title}؛ ${faNumber(
        count
      )} نماد در کتابخانه‌ی تعبیر خواب نیلوا‌مون با تصویر و صفحه‌ی مستقل.`
    : `آرشیو ${category.title} در کتابخانه‌ی تعبیر خواب نیلوا‌مون؛ این موضوع هنوز نمادی ندارد.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/tabir-khab/library/category/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/tabir-khab/library/category/${category.slug}`,
      locale: "fa_IR",
      type: "website",
    },
  };
}

/**
 * مثل آرشیو حرف، پارامتر مسیر داخل مرز Suspense خوانده می‌شود تا
 * ناوبری فوری Next.js 16 داده‌ی URL را بیرون از Suspense نبیند.
 */
export default function DreamCategoryPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <DreamCategoryContent params={params} />
    </Suspense>
  );
}

function CategoryPageFallback() {
  return (
    <div className="nv-page nv-page--dream" aria-busy="true">
      <div className="nv-dl-skeleton">
        <span className="nv-dl-skeleton__line nv-dl-skeleton__line--title" />
        <span className="nv-dl-skeleton__line" />
        <span className="nv-dl-skeleton__line nv-dl-skeleton__line--short" />
        <span className="nv-sr-only">در حال بارگذاری نمادهای این موضوع…</span>
      </div>
    </div>
  );
}

async function DreamCategoryContent({ params }: PageProps) {
  const { category } = await params;

  return <DreamCategoryArchive categorySlug={category} page={1} />;
}
