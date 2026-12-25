import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import RecipeCard from "@/components/cooking/RecipeCard";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import MediaCard from "@/components/sections/MediaCard";
import SectionIcon from "@/components/sections/SectionIcon";
import {
  SectionHeading,
  SectionTrail,
} from "@/components/sections/SectionParts";
import {
  articlesInCategory,
  cookingCategories,
  getCookingCategory,
  recipesInCategory,
} from "@/data/cooking";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return cookingCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCookingCategory(slug);

  if (!category) return {};

  const title = `${category.title} | آشپزی نیلوا‌مون`;

  return {
    title,
    description: category.description,
    alternates: { canonical: `/cooking/${category.slug}` },
    openGraph: {
      title,
      description: category.description,
      url: `/cooking/${category.slug}`,
      locale: "fa_IR",
      type: "website",
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export default async function CookingCategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const category = getCookingCategory(slug);

  if (!category) notFound();

  const categoryRecipes = recipesInCategory(category.slug);
  const categoryArticles = articlesInCategory(category.slug);
  const total = categoryRecipes.length + categoryArticles.length;
  const otherCategories = cookingCategories
    .filter((item) => item.slug !== category.slug)
    .slice(0, 3);

  const crumbs = [
    { name: "خانه", path: "/" },
    { name: "آشپزی", path: "/cooking" },
    { name: category.title, path: `/cooking/${category.slug}` },
  ];

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "آشپزی", href: "/cooking" },
        { label: category.title },
      ]}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: category.title,
          description: category.description,
          path: `/cooking/${category.slug}`,
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--cooking nv-cook">
        <section
          className="nv-cook-hero nv-cook-hero--category"
          aria-labelledby="cooking-category-title"
        >
          <div className="nv-cook-hero__media">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              priority
              sizes="(max-width: 1152px) 92vw, 1088px"
              className="nv-cook-hero__image"
              style={category.focus ? { objectPosition: category.focus } : undefined}
            />
            <span className="nv-cook-hero__veil" aria-hidden="true" />

            <div className="nv-cook-hero__plate">
              <div className="nv-cook-hero__plate-inner">
                <span className="nv-cook-hero__star" aria-hidden="true">
                  ✦
                </span>
                <p className="nv-cook-hero__name">{category.short}</p>
                <span className="nv-cook-hero__rule" aria-hidden="true" />
                <p className="nv-cook-hero__sub">آشپزی نیلوا‌مون</p>
              </div>
            </div>
          </div>

          <div className="nv-cook-hero__body">
            <p className="nv-cook-hero__eyebrow">
              آشپزی نیلوا‌مون · {total > 0 ? `${faNumber(total)} مطلب` : "به‌زودی"}
            </p>
            <h1 id="cooking-category-title" className="nv-cook-hero__title">
              {category.title}
            </h1>
            <p className="nv-cook-hero__lead">{category.description}</p>

            <div className="nv-cook-hero__actions">
              <a href="#cooking-recipes" className="nv-cook-btn nv-cook-btn--primary">
                {total > 0 ? "دستورهای این دسته" : "وضعیت دستورها"}
                <span aria-hidden="true">←</span>
              </a>
              <Link href="/cooking" className="nv-cook-btn">
                بازگشت به دنیای آشپزی
              </Link>
            </div>
          </div>
        </section>

        <section
          className="nv-cook-section"
          id="cooking-recipes"
          aria-labelledby="cooking-recipes-title"
        >
          <SectionHeading
            eyebrow={total > 0 ? `${faNumber(total)} مطلب` : "به‌زودی"}
            icon={<SectionIcon name={category.icon} size={14} />}
            title={`دستورهای ${category.title}`}
            lead="هر دستور با عکس، زمان آماده‌سازی و پخت و سطح دشواری نمایش داده می‌شود."
            id="cooking-recipes-title"
          />

          {total === 0 ? (
            <div className="nv-cook-empty">
              <span className="nv-cook-empty__icon" aria-hidden="true">
                <SectionIcon name={category.icon} size={26} />
              </span>
              <h3 className="nv-cook-empty__title">
                هنوز دستوری در این دسته منتشر نشده
              </h3>
              <p className="nv-cook-empty__text">
                این صفحه برای دستورهای واقعی «{category.title}» آماده است. اولین
                دستور به‌زودی همین‌جا نمایش داده می‌شود؛ برای پر کردن فهرست، هیچ
                دستور ساختگی نوشته نمی‌شود.
              </p>
              <div className="nv-cook-empty__actions">
                <Link
                  href="/cooking#cooking-categories"
                  className="nv-cook-btn nv-cook-btn--primary"
                >
                  دیدن همه‌ی دسته‌ها
                  <span aria-hidden="true">←</span>
                </Link>
                <Link href="/cooking" className="nv-cook-btn">
                  بازگشت به دنیای آشپزی
                </Link>
              </div>
            </div>
          ) : (
            <div className="nv-cook-grid">
              {categoryRecipes.map((recipe, index) => (
                <RecipeCard
                  key={recipe.slug}
                  recipe={recipe}
                  priority={index === 0}
                />
              ))}

              {categoryArticles.map((article) => (
                <MediaCard
                  key={article.slug}
                  href={`/cooking/articles/${article.slug}`}
                  kind="مقاله"
                  icon="leaf"
                  title={article.title}
                  summary={article.summary}
                  image={article.image}
                  imageAlt={article.imageAlt}
                  meta={
                    article.readingMinutes
                      ? [`${faNumber(article.readingMinutes)} دقیقه مطالعه`]
                      : undefined
                  }
                />
              ))}
            </div>
          )}
        </section>

        {otherCategories.length > 0 && (
          <SectionTrail
            title="دسته‌های دیگر آشپزی"
            items={otherCategories.map((item) => ({
              label: "دسته‌بندی",
              title: item.title,
              description: item.short,
              href: `/cooking/${item.slug}`,
            }))}
          />
        )}
      </div>
    </FortunePageShell>
  );
}
