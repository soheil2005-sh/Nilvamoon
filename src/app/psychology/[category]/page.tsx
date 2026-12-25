import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import JsonLd from "@/components/sections/JsonLd";
import FortuneBreadcrumb from "@/components/fortune/shared/FortuneBreadcrumb";
import PsychIcon from "@/components/psychology/PsychIcon";
import PsychologyArticleCard from "@/components/psychology/PsychologyArticleCard";
import PsychologyCategoryHero from "@/components/psychology/PsychologyCategoryHero";
import {
  SectionEmpty,
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  getPsychologyCategory,
  psychologyCategories,
  psychologyArticlesInCategory,
  psychologyCategoryHref,
  relatedPsychologyCategories,
} from "@/data/psychology";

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

  const title = category.metaTitle;

  return {
    title,
    description: category.metaDescription,
    alternates: { canonical: `/psychology/${category.slug}` },
    openGraph: {
      title,
      description: category.metaDescription,
      url: `/psychology/${category.slug}`,
      locale: "fa_IR",
      type: "website",
    },
  };
}

/**
 * پوشه‌ی مسیر، پارامتر را نمی‌خواند؛ فقط پوسته‌ی ثابت (هدر، فوتر و
 * breadcrumb سالم) را می‌سازد و محتوای وابسته به آدرس را داخل
 * Suspense تحویل می‌دهد. این کار هشدار
 * «Next.js encountered URL data outside of Suspense» را از خودِ
 * علت برطرف می‌کند: پوسته‌ی مشترک بین لینک‌ها قابل استفاده‌ی مجدد است.
 */
export default function PsychologyCategoryPage({ params }: PageProps) {
  return (
    <FortunePageShell>
      <Suspense fallback={<CategoryFallback />}>
        <CategoryContent params={params} />
      </Suspense>
    </FortunePageShell>
  );
}

async function CategoryContent({ params }: PageProps) {
  const { category: slug } = await params;
  const category = getPsychologyCategory(slug);

  if (!category) notFound();

  const articles = psychologyArticlesInCategory(category.slug);
  const related = relatedPsychologyCategories(category.slug);
  const isTests = category.slug === "testhaye-ravanshenasi";

  return (
    <>
      <FortuneBreadcrumb
        items={[
          { label: "روان‌شناسی", href: "/psychology" },
          { label: category.title },
        ]}
      />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "روان‌شناسی", path: "/psychology" },
          { name: category.title, path: `/psychology/${category.slug}` },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: category.h1,
          description: category.metaDescription,
          path: `/psychology/${category.slug}`,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--psychology">
        <PsychologyCategoryHero category={category} articleCount={articles.length} />

        <section className="nv-block" aria-labelledby="category-articles-title">
          <SectionHeading
            id="category-articles-title"
            eyebrow="مقاله‌ها"
            icon={<PsychIcon name="book" size={14} strokeWidth={1.9} />}
            title={
              articles.length > 0
                ? `مقاله‌های ${category.title}`
                : "مقاله‌های این موضوع"
            }
          />

          {articles.length === 0 ? (
            <SectionEmpty
              icon={category.icon}
              title="اولین مقاله‌ها در راه‌اند"
              description="داریم مطالب این بخش را با دقت آماده می‌کنیم تا هر مقاله اطلاعات مفید و قابل اعتمادی برای شناخت بهتر خودت در اختیارت بگذارد. تا آن زمان هیچ مقاله‌ی ساختگی نمایش داده نمی‌شود."
            >
              <Link href="/psychology" className="nv-button">
                بازگشت به همه‌ی موضوع‌ها
              </Link>
            </SectionEmpty>
          ) : (
            <div className="nv-psy-grid nv-psy-grid--all">
              {articles.map((article) => (
                <PsychologyArticleCard
                  key={article.slug}
                  href={`/psychology/articles/${article.slug}`}
                  title={article.title}
                  summary={article.summary}
                  categoryTitle={category.title}
                  icon={category.icon}
                  image={article.image}
                  imageAlt={article.imageAlt}
                  readingMinutes={article.readingMinutes}
                />
              ))}
            </div>
          )}
        </section>

        {isTests && (
          <SectionNote title="درباره‌ی انتشار آزمون‌ها">
            <p>
              آزمون‌های روان‌شناسی فقط با پرسش‌نامه‌ی معتبر و روش نمره‌گذاری
              مشخص منتشر می‌شوند. معیارها و وضعیت فعلی را در{" "}
              <Link href="/psychology/tests">صفحه‌ی آزمون‌های روان‌شناسی</Link>{" "}
              ببین.
            </p>
          </SectionNote>
        )}

        <section className="nv-block" aria-labelledby="faq-title">
          <SectionHeading
            id="faq-title"
            eyebrow="پرسش‌های رایج"
            icon={<PsychIcon name="faq" size={14} strokeWidth={1.9} />}
            title="سؤال‌هایی که زیاد پرسیده می‌شود"
          />

          <div className="nv-faq">
            {category.faq.map((item) => (
              <details key={item.question} className="nv-faq__item">
                <summary className="nv-faq__q">{item.question}</summary>
                <p className="nv-faq__a">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <SectionTrail
            title="موضوع‌های مرتبط روان‌شناسی"
            items={related.map((item) => ({
              label: "موضوع",
              title: item.title,
              description: item.short,
              href: psychologyCategoryHref(item.slug),
            }))}
          />
        )}

        <div className="nv-back">
          <Link href="/psychology" className="nv-button nv-button--primary">
            بازگشت به کتابخانه‌ی روان‌شناسی
          </Link>
        </div>
      </div>
    </>
  );
}

/** نمای انتظار؛ هم‌شکل با محتوای نهایی تا جهش چیدمان کم باشد. */
function CategoryFallback() {
  return (
    <div className="nv-page nv-page--psychology">
      <div className="nv-psy-skeleton" aria-busy="true">
        <span className="nv-psy-skeleton__crumb" />
        <span className="nv-psy-skeleton__banner" />
        <span className="nv-psy-skeleton__line" />
        <span className="nv-psy-skeleton__line nv-psy-skeleton__line--short" />
        <div className="nv-psy-skeleton__grid" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <p className="sr-only" role="status">
        در حال بارگذاری موضوع روان‌شناسی…
      </p>
    </div>
  );
}
