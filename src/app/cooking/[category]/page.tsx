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

      <div className="nv-page nv-page--cooking">
        <SectionBanner
          eyebrow={`آشپزی · ${faNumber(total)} مطلب`}
          title={category.title}
          lead={category.description}
        />

        {total === 0 ? (
          <SectionEmpty
            icon={category.icon}
            title="این دسته هنوز مطلبی ندارد"
            description="دسته‌بندی و قالب صفحه آماده است. اولین دستور یا مقاله‌ی این دسته به‌زودی از همین‌جا منتشر می‌شود."
          >
            <Link href="/cooking" className="nv-button">
              بازگشت به همه‌ی دسته‌ها
            </Link>
          </SectionEmpty>
        ) : (
          <div className="nv-card-grid">
            {categoryRecipes.map((recipe) => (
              <MediaCard
                key={recipe.slug}
                href={`/cooking/recipes/${recipe.slug}`}
                kind="دستور پخت"
                icon="pot"
                title={recipe.title}
                summary={recipe.summary}
                image={recipe.image}
                imageAlt={recipe.imageAlt}
                meta={[recipe.prepTime, recipe.cookTime, recipe.difficulty]}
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
              />
            ))}
          </div>
        )}

        <SectionNote title="درباره‌ی این دسته">
          <p>
            مطالب این بخش آموزشی و کاربردی‌اند. اگر موضوعی به تغذیه یا سلامت
            مربوط باشد، متن جای توصیه‌ی پزشک یا متخصص تغذیه را نمی‌گیرد.
          </p>
        </SectionNote>

        <SectionTrail
          title="دسته‌های دیگر آشپزی"
          items={cookingCategories
            .filter((item) => item.slug !== category.slug)
            .slice(0, 4)
            .map((item) => ({
              label: "دسته‌بندی",
              title: item.title,
              description: item.short,
              href: `/cooking/${item.slug}`,
            }))}
        />
      </div>
    </FortunePageShell>
  );
}
