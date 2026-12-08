import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/sections/JsonLd";
import MediaCard from "@/components/sections/MediaCard";
import {
  SectionBanner,
  SectionEmpty,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  getPsychologyCategory,
  psychologyCategories,
  psychologyArticlesInCategory,
} from "@/data/psychology";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return psychologyCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getPsychologyCategory(slug);

  if (!category) return {};

  const title = `${category.title} | روان‌شناسی نیلوا‌مون`;

  return {
    title,
    description: category.description,
    alternates: { canonical: `/psychology/${category.slug}` },
    openGraph: {
      title,
      description: category.description,
      url: `/psychology/${category.slug}`,
      locale: "fa_IR",
      type: "website",
    },
  };
}

export default async function PsychologyCategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const category = getPsychologyCategory(slug);

  if (!category) notFound();

  const articles = psychologyArticlesInCategory(category.slug);

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "روان‌شناسی", href: "/psychology" },
        { label: category.title },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "روان‌شناسی", path: "/psychology" },
          { name: category.title, path: `/psychology/${category.slug}` },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: category.title,
          description: category.description,
          path: `/psychology/${category.slug}`,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--psychology">
        <SectionBanner
          eyebrow={`روان‌شناسی · ${faNumber(articles.length)} مقاله`}
          title={category.title}
          lead={category.description}
        />

        {articles.length === 0 ? (
          <SectionEmpty
            icon={category.icon}
            title="این موضوع هنوز مقاله‌ای ندارد"
            description="قالب مقاله و دسته‌بندی آماده است. اولین متن این موضوع به‌زودی منتشر می‌شود؛ هیچ مقاله‌ی ساختگی برای پر کردن صفحه نوشته نمی‌شود."
          >
            <Link href="/psychology" className="nv-button">
              بازگشت به همه‌ی موضوع‌ها
            </Link>
          </SectionEmpty>
        ) : (
          <div className="nv-card-grid">
            {articles.map((article) => (
              <MediaCard
                key={article.slug}
                href={`/psychology/articles/${article.slug}`}
                kind="مقاله"
                icon="mind"
                title={article.title}
                summary={article.summary}
                image={article.image}
                imageAlt={article.imageAlt}
              />
            ))}
          </div>
        )}

        {category.slug === "testhaye-ravanshenasi" && (
          <SectionNote title="درباره‌ی آزمون‌ها">
            <p>
              آزمون‌های روان‌شناسی فقط با پرسش‌نامه‌ی معتبر و روش نمره‌گذاری
              مشخص منتشر می‌شوند. وضعیت فعلی و معیارهای انتشار را در{" "}
              <Link href="/psychology/tests">صفحه‌ی آزمون‌ها</Link> ببین.
            </p>
          </SectionNote>
        )}

        <SectionTrail
          title="موضوع‌های دیگر روان‌شناسی"
          items={psychologyCategories
            .filter((item) => item.slug !== category.slug)
            .slice(0, 4)
            .map((item) => ({
              label: "موضوع",
              title: item.title,
              description: item.short,
              href:
                item.slug === "testhaye-ravanshenasi"
                  ? "/psychology/tests"
                  : `/psychology/${item.slug}`,
            }))}
        />
      </div>
    </FortunePageShell>
  );
}
