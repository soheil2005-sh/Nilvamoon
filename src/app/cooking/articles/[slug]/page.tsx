import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/sections/JsonLd";
import { SectionNote, SectionTrail } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  getCookingCategory,
  getFoodArticle,
} from "@/data/cooking";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

/* مسیر بدون محتوای منتشرشده به‌صورت درخواستی رندر می‌شود. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

/* بدون مقاله‌ی منتشرشده، مسیر به‌صورت درخواستی رندر می‌شود. */

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getFoodArticle(slug);

  if (!article) return {};

  return {
    title: `${article.title} | آشپزی نیلوا‌مون`,
    description: article.summary,
    alternates: { canonical: `/cooking/articles/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `/cooking/articles/${article.slug}`,
      locale: "fa_IR",
      type: "article",
      ...(article.image ? { images: [{ url: article.image }] } : {}),
    },
  };
}

export default async function FoodArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getFoodArticle(slug);

  if (!article) notFound();

  const category = getCookingCategory(article.category);
  const path = `/cooking/articles/${article.slug}`;

  const related = (article.related ?? [])
    .map((item) => getFoodArticle(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "آشپزی", href: "/cooking" },
        ...(category
          ? [{ label: category.title, href: `/cooking/${category.slug}` }]
          : []),
        { label: article.title },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "آشپزی", path: "/cooking" },
          ...(category
            ? [{ name: category.title, path: `/cooking/${category.slug}` }]
            : []),
          { name: article.title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.summary,
          path,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          image: article.image,
        })}
      />

      <div className="nv-page nv-page--cooking">
        <article className="nv-article">
          <header className="nv-article__head">
            {category && (
              <Link href={`/cooking/${category.slug}`} className="nv-badge">
                {category.title}
              </Link>
            )}

            <h1 className="nv-article__title">{article.title}</h1>
            <p className="nv-article__summary">{article.summary}</p>

            <p className="nv-article__meta">
              <time dateTime={article.publishedAt}>
                {new Date(article.publishedAt).toLocaleDateString("fa-IR", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              {article.readingMinutes && (
                <span>
                  · {article.readingMinutes.toLocaleString("fa-IR")} دقیقه مطالعه
                </span>
              )}
            </p>
          </header>

          {article.image && (
            <div className="nv-article__media">
              <Image
                src={article.image}
                alt={article.imageAlt ?? article.title}
                fill
                priority
                sizes="(max-width: 767px) 92vw, 880px"
                className="nv-article__image"
              />
            </div>
          )}

          <div className="nv-prose nv-prose--article">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>

          <SectionNote title="درباره‌ی این مطلب">
            <p>
              این مقاله آموزشی است و جای مشاوره‌ی پزشک یا متخصص تغذیه را
              نمی‌گیرد. هیچ ماده‌ی غذایی در نیلوا‌مون به‌عنوان درمان بیماری
              معرفی نمی‌شود.
            </p>
          </SectionNote>
        </article>

        {related.length > 0 && (
          <SectionTrail
            title="مطالب مرتبط"
            items={related.map((item) => ({
              label: "مقاله",
              title: item.title,
              description: item.summary,
              href: `/cooking/articles/${item.slug}`,
            }))}
          />
        )}
      </div>
    </FortunePageShell>
  );
}
