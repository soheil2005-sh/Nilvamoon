import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import DreamCategoryArchive from "@/components/dream/DreamCategoryArchive";
import {
  DREAM_PER_PAGE,
  dreamCategories,
  dreamPageNumbers,
  symbolsByCategory,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

type PageProps = {
  params: Promise<{ category: string; page: string }>;
};

export function generateStaticParams() {
  const params = dreamCategories.flatMap((category) => {
    const totalPages = Math.ceil(
      symbolsByCategory(category.slug).length / DREAM_PER_PAGE
    );

    return dreamPageNumbers(totalPages).map((page) => ({
      category: category.slug,
      page: String(page),
    }));
  });

  return params.length > 0
    ? params
    : [{ category: dreamCategories[0].slug, page: "2" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category: slug, page: pageParam } = await params;
  const category = dreamCategories.find((item) => item.slug === slug);
  const page = Number(pageParam);

  if (!category || !Number.isInteger(page) || page < 2) return {};

  const count = symbolsByCategory(category.slug).length;
  const totalPages = Math.max(1, Math.ceil(count / DREAM_PER_PAGE));
  const path = `/tabir-khab/library/category/${category.slug}/page/${page}`;
  const indexable = page <= totalPages;
  const title = `تعبیر خواب ${category.title} — صفحه‌ی ${faNumber(page)}`;
  const description = `صفحه‌ی ${faNumber(page)} از نمادهای خواب موضوع ${
    category.title
  }؛ ${faNumber(count)} نماد در کتابخانه‌ی نیلوا‌مون.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    robots: indexable ? undefined : { index: false, follow: true },
  };
}

export default function DreamCategoryPagedPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <DreamCategoryPagedContent params={params} />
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

async function DreamCategoryPagedContent({ params }: PageProps) {
  const { category, page: pageParam } = await params;
  const page = Number(pageParam);

  if (!Number.isInteger(page) || page < 2) notFound();

  return <DreamCategoryArchive categorySlug={category} page={page} />;
}
