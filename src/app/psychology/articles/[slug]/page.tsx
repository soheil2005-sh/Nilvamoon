import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookMarked, BookOpen, Clock, HelpCircle, Sparkles } from "lucide-react";

import JsonLd from "@/components/sections/JsonLd";
import { SectionNote } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import PsychIcon from "@/components/psychology/PsychIcon";
import PsychologyArticleBody from "@/components/psychology/PsychologyArticleBody";
import PsychologyArticleCard from "@/components/psychology/PsychologyArticleCard";
import PsychologyFeatureImage from "@/components/psychology/PsychologyFeatureImage";
import {
  getPsychologyArticle,
  getPsychologyCategory,
  psychologyArticles,
} from "@/data/psychology";
import { faNumber } from "@/lib/calendar";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

/* این مسیر پیش‌ساخته می‌شود؛ با فعال بودن Cache Components،
   render کامل مسیر مجاز است. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return psychologyArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPsychologyArticle(slug);

  if (!article) return {};

  const title = article.seoTitle ?? article.title;
  const description = article.metaDescription ?? article.summary;

  return {
    title,
    description,
    keywords: article.keywords,
    alternates: { canonical: `/psychology/articles/${article.slug}` },
    openGraph: {
      title,
      description,
      url: `/psychology/articles/${article.slug}`,
      locale: "fa_IR",
      type: "article",
      ...(article.image ? { images: [{ url: article.image, alt: article.imageAlt }] } : {}),
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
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

  const hasFaq = Boolean(article.faq && article.faq.length > 0);

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "روان‌شناسی", href: "/psychology" },
        ...(category
          ? [{ label: category.title, href: `/psychology/${category.slug}` }]
          : []),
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
          description: article.metaDescription ?? article.summary,
          path,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          image: article.image,
        })}
      />
      {hasFaq && (
        <JsonLd data={faqJsonLd({ path, items: article.faq ?? [] })} />
      )}

      <div className="nv-page nv-page--psychology">
        <article className="nv-psy-article">
          <div className="nv-psy-article__cover">
            <div className="nv-psy-article__topline">
              {category && (
                <Link
                  href={`/psychology/${category.slug}`}
                  className="nv-psy-pill"
                >
                  <PsychIcon name={category.icon} size={14} strokeWidth={1.8} />
                  <span>{category.title}</span>
                </Link>
              )}

              <span className="nv-psy-article__meta">
                {typeof article.readingMinutes === "number" && (
                  <span className="nv-psy-article__mins">
                    <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                    {faNumber(article.readingMinutes)} دقیقه مطالعه
                  </span>
                )}
                {article.publishedAt && (
                  <span>
                    <time dateTime={article.publishedAt}>
                      {new Date(article.publishedAt).toLocaleDateString("fa-IR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </span>
                )}
              </span>
            </div>

            <PsychologyFeatureImage
              src={article.image}
              alt={article.imageAlt ?? article.title}
              icon={category?.icon}
              topic={category?.title}
            />
          </div>

          <header className="nv-psy-article__head">
            <h1 className="nv-psy-article__title">{article.title}</h1>
            <p className="nv-psy-article__summary">{article.summary}</p>
          </header>

          {article.intro && article.intro.length > 0 && (
            <div className="nv-psy-glass nv-psy-glass--intro">
              <span className="nv-psy-glass__label">
                <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
                درآمد
              </span>
              {article.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          )}

          <PsychologyArticleBody sections={article.sections} />

          {hasFaq && (
            <section className="nv-psy-glass nv-psy-glass--faq" aria-labelledby="psy-faq-title">
              <h2 id="psy-faq-title" className="nv-psy-glass__title">
                <span className="nv-psy-glass__icon" aria-hidden="true">
                  <HelpCircle size={17} strokeWidth={1.8} />
                </span>
                پرسش‌های متداول
              </h2>

              <div className="nv-faq">
                {(article.faq ?? []).map((item) => (
                  <details key={item.question} className="nv-faq__item">
                    <summary className="nv-faq__q">{item.question}</summary>
                    <p className="nv-faq__a">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {article.references && article.references.length > 0 && (
            <section className="nv-psy-glass nv-psy-glass--refs" aria-labelledby="psy-refs-title">
              <h2 id="psy-refs-title" className="nv-psy-glass__title">
                <span className="nv-psy-glass__icon" aria-hidden="true">
                  <BookMarked size={17} strokeWidth={1.8} />
                </span>
                منابع و مطالعه بیشتر
              </h2>

              <ul className="nv-psy-refs">
                {article.references.map((reference) => (
                  <li key={reference.label}>
                    {reference.href ? (
                      <a
                        href={reference.href}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                      >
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

          <SectionNote title="یادآوری مهم" tone="warn">
            <p>
              این متن آموزشی است و تشخیص یا توصیه‌ی درمانی نیست. برای ارزیابی
              وضعیت خودت، با روان‌شناس یا پزشک مشورت کن. در وضعیت بحرانی،
              اورژانس اجتماعی (۱۲۳) در دسترس است.
            </p>
          </SectionNote>

          {related.length > 0 && (
            <section className="nv-psy-block" aria-labelledby="psy-related-title">
              <header className="nv-head">
                <p className="nv-head__eyebrow">
                  <span className="nv-head__icon" aria-hidden="true">
                    <BookOpen size={14} strokeWidth={1.9} />
                  </span>
                  ادامه‌ی مطالعه
                </p>
                <h2 id="psy-related-title" className="nv-head__title">
                  مقاله‌های مرتبط
                </h2>
              </header>

              <div className="nv-psy-grid">
                {related.map((item) => {
                  const relatedCategory = getPsychologyCategory(item.category);

                  return (
                    <PsychologyArticleCard
                      key={item.slug}
                      href={`/psychology/articles/${item.slug}`}
                      title={item.title}
                      summary={item.summary}
                      categoryTitle={relatedCategory?.title}
                      icon={relatedCategory?.icon}
                      image={item.image}
                      imageAlt={item.imageAlt}
                      readingMinutes={item.readingMinutes}
                    />
                  );
                })}
              </div>
            </section>
          )}
        </article>
      </div>
    </FortunePageShell>
  );
}
