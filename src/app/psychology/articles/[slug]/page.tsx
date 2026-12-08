import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/sections/JsonLd";
import { SectionNote, SectionTrail } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  getPsychologyArticle,
  getPsychologyCategory,
} from "@/data/psychology";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

/* مسیر بدون محتوای منتشرشده به‌صورت درخواستی رندر می‌شود. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

/* بدون مقاله‌ی منتشرشده، مسیر به‌صورت درخواستی رندر می‌شود. */

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPsychologyArticle(slug);

  if (!article) return {};

  return {
    title: `${article.title} | روان‌شناسی نیلوا‌مون`,
    description: article.summary,
    alternates: { canonical: `/psychology/articles/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.summary,
      url: `/psychology/articles/${article.slug}`,
      locale: "fa_IR",
      type: "article",
      ...(article.image ? { images: [{ url: article.image }] } : {}),
    },
  };
}

export default async function PsychologyArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getPsychologyArticle(slug);

  if (!article) notFound();

  const category = getPsychologyCategory(article.category);
  const path = `/psychology/articles/${article.slug}`;

  const related = (article.related ?? [])
    .map((item) => getPsychologyArticle(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "روان‌شناسی", href: "/psychology" },
        ...(category
          ? [{ label: category.title, href: `/psychology/${category.slug}` }]
          : []),
        { label: article.title },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "روان‌شناسی", path: "/psychology" },
          ...(category
            ? [{ name: category.title, path: `/psychology/${category.slug}` }]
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

      <div className="nv-page nv-page--psychology">
        <article className="nv-article">
          <header className="nv-article__head">
            {category && (
              <Link href={`/psychology/${category.slug}`} className="nv-badge">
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

          {article.references && article.references.length > 0 && (
            <section className="nv-references" aria-labelledby="refs-title">
              <h2 id="refs-title">منابع</h2>
              <ul>
                {article.references.map((reference) => (
                  <li key={reference.label}>
                    {reference.href ? (
                      <a href={reference.href} rel="noopener noreferrer nofollow">
                        {reference.label}
                      </a>
                    ) : (
                      reference.label
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <SectionNote title="یادآوری مهم">
            <p>
              این متن آموزشی است و تشخیص یا توصیه‌ی درمانی نیست. برای ارزیابی
              وضعیت خودت، با روان‌شناس یا پزشک مشورت کن. در وضعیت بحرانی،
              اورژانس اجتماعی (۱۲۳) در دسترس است.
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
              href: `/psychology/articles/${item.slug}`,
            }))}
          />
        )}
      </div>
    </FortunePageShell>
  );
}
