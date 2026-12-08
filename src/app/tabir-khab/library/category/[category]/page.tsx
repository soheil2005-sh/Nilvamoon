import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import DreamAlphabet from "@/components/dream/DreamAlphabet";
import JsonLd from "@/components/sections/JsonLd";
import { SectionBanner, SectionEmpty, SectionTrail } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  dreamCategories,
  symbolsByCategory,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return dreamCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = dreamCategories.find((item) => item.slug === slug);

  if (!category) return {};

  const title = `تعبیر خواب ${category.title}`;

  return {
    title,
    description: `نمادهای خواب مرتبط با ${category.title} در کتابخانه‌ی تعبیر خواب نیلوا‌مون؛ فهرست نمادها و تعبیرهای ثبت‌شده.`,
    alternates: { canonical: `/tabir-khab/library/category/${category.slug}` },
  };
}

export default async function DreamCategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const category = dreamCategories.find((item) => item.slug === slug);

  if (!category) notFound();

  const symbols = symbolsByCategory(category.slug);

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
          {
            name: category.title,
            path: `/tabir-khab/library/category/${category.slug}`,
          },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: `تعبیر خواب ${category.title}`,
          description: `نمادهای خواب مرتبط با ${category.title} در کتابخانه‌ی نیلوا‌مون.`,
          path: `/tabir-khab/library/category/${category.slug}`,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--dream">
        <SectionBanner
          eyebrow={`کتابخانه‌ی تعبیر خواب · ${faNumber(symbols.length)} نماد`}
          title={category.title}
          lead="نمادهای این موضوع، به‌ترتیب حروف الفبا در فهرست زیر قرار می‌گیرند."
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

        <DreamAlphabet />

        <SectionTrail
          title="موضوع‌های دیگر کتابخانه"
          items={dreamCategories
            .filter((item) => item.slug !== category.slug)
            .slice(0, 3)
            .map((item) => ({
              label: "موضوع",
              title: item.title,
              description: "نمادهای این موضوع در کتابخانه‌ی تعبیر خواب.",
              href: `/tabir-khab/library/category/${item.slug}`,
            }))}
        />
      </div>
    </FortunePageShell>
  );
}
