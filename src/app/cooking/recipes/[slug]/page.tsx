import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { SectionTrail } from "@/components/sections/SectionParts";
import {
  getCookingCategory,
  getRecipe,
  recipes,
  relatedRecipes,
} from "@/data/cooking";
import {
  breadcrumbJsonLd,
  persianDurationToIso,
  recipeJsonLd,
} from "@/lib/seo";

/* این مسیر پیش‌ساخته می‌شود؛ با فعال بودن Cache Components،
   render کامل مسیر مجاز است. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);

  if (!recipe) return {};

  const description = recipe.summary ?? recipe.intro ?? recipe.title;

  return {
    title: `${recipe.title} | دستور پخت نیلوا‌مون`,
    description,
    alternates: { canonical: `/cooking/recipes/${recipe.slug}` },
    openGraph: {
      title: recipe.title,
      description,
      url: `/cooking/recipes/${recipe.slug}`,
      locale: "fa_IR",
      type: "article",
      ...(recipe.image
        ? { images: [{ url: recipe.image, alt: recipe.imageAlt ?? recipe.title }] }
        : {}),
    },
  };
}

export default async function RecipePage({ params }: PageProps) {
  const { slug } = await params;
  const recipe = getRecipe(slug);

  if (!recipe) notFound();

  const category = getCookingCategory(recipe.category);
  const related = relatedRecipes(recipe);
  const path = `/cooking/recipes/${recipe.slug}`;
  const description = recipe.summary ?? recipe.intro ?? recipe.title;

  const ingredients = (recipe.ingredients ?? []).flatMap((group) => group.items);
  const steps = recipe.steps ?? [];

  const facts = [
    { label: "آماده‌سازی", value: recipe.prepTime },
    { label: "پخت", value: recipe.cookTime },
    { label: "زمان کل", value: recipe.totalTime },
    { label: "به اندازه‌ی", value: recipe.servings },
    { label: "سطح", value: recipe.difficulty },
  ].filter(
    (item): item is { label: string; value: string } => Boolean(item.value),
  );

  const nutrition = recipe.nutrition
    ? [
        { label: "انرژی", value: recipe.nutrition.calories },
        { label: "پروتئین", value: recipe.nutrition.protein },
        { label: "کربوهیدرات", value: recipe.nutrition.carbs },
        { label: "چربی", value: recipe.nutrition.fat },
      ].filter(
        (item): item is { label: string; value: string } => Boolean(item.value),
      )
    : [];

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "آشپزی", href: "/cooking" },
        ...(category
          ? [{ label: category.title, href: `/cooking/${category.slug}` }]
          : []),
        { label: recipe.title },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "آشپزی", path: "/cooking" },
          ...(category
            ? [{ name: category.title, path: `/cooking/${category.slug}` }]
            : []),
          { name: recipe.title, path },
        ])}
      />
      <JsonLd
        data={recipeJsonLd({
          title: recipe.title,
          description,
          path,
          image: recipe.image ?? "",
          prepTime: persianDurationToIso(recipe.prepTime ?? ""),
          cookTime: persianDurationToIso(recipe.cookTime ?? ""),
          totalTime: persianDurationToIso(recipe.totalTime ?? ""),
          servings: recipe.servings ?? "",
          ingredients,
          steps,
          publishedAt: recipe.publishedAt,
        })}
      />

      <div className="nv-page nv-page--cooking nv-cook">
        <article className="nv-cook-recipe">
          <header className="nv-cook-recipe__hero">
            {recipe.image && (
              <div className="nv-cook-recipe__media">
                <Image
                  src={recipe.image}
                  alt={recipe.imageAlt ?? recipe.title}
                  fill
                  priority
                  sizes="(max-width: 1152px) 92vw, 1088px"
                  className="nv-cook-recipe__image"
                />
                <span className="nv-cook-recipe__veil" aria-hidden="true" />
                <div className="nv-cook-recipe__plate">
                  <div className="nv-cook-recipe__plate-inner">
                    <span className="nv-cook-recipe__star" aria-hidden="true">
                      ✦
                    </span>
                    <h1 className="nv-cook-recipe__title">{recipe.title}</h1>
                  </div>
                </div>
              </div>
            )}

            <div className="nv-cook-recipe__head">
              {category && (
                <Link
                  href={`/cooking/${category.slug}`}
                  className="nv-cook-recipe__badge"
                >
                  {category.title}
                </Link>
              )}

              {!recipe.image && (
                <h1 className="nv-cook-recipe__title">{recipe.title}</h1>
              )}

              {recipe.summary && (
                <p className="nv-cook-recipe__summary">{recipe.summary}</p>
              )}

              {facts.length > 0 && (
                <dl className="nv-cook-recipe__facts">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </header>

          {recipe.intro && (
            <p className="nv-cook-recipe__intro">{recipe.intro}</p>
          )}

          {(ingredients.length > 0 || steps.length > 0) && (
            <div className="nv-cook-recipe__body">
              {ingredients.length > 0 && (
                <aside
                  className="nv-cook-recipe__panel nv-cook-recipe__panel--ingredients"
                  aria-labelledby="ingredients-title"
                >
                  <h2 id="ingredients-title">مواد اولیه</h2>

                  {(recipe.ingredients ?? []).map((group, index) => (
                    <div
                      key={group.title ?? index}
                      className="nv-cook-recipe__group"
                    >
                      {group.title && <h3>{group.title}</h3>}
                      <ul>
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </aside>
              )}

              {steps.length > 0 && (
                <section
                  className="nv-cook-recipe__panel nv-cook-recipe__panel--steps"
                  aria-labelledby="steps-title"
                >
                  <h2 id="steps-title">مراحل پخت</h2>

                  <ol>
                    {steps.map((step, index) => (
                      <li key={step}>
                        <span className="nv-cook-recipe__num" aria-hidden="true">
                          {(index + 1).toLocaleString("fa-IR")}
                        </span>
                        <p>{step}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          )}

          {recipe.tips && recipe.tips.length > 0 && (
            <section
              className="nv-cook-recipe__panel nv-cook-recipe__panel--tips"
              aria-labelledby="tips-title"
            >
              <h2 id="tips-title">نکته‌های پخت</h2>
              <ul>
                {recipe.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          )}

          {nutrition.length > 0 && (
            <section
              className="nv-cook-recipe__panel nv-cook-recipe__panel--nutrition"
              aria-labelledby="nutrition-title"
            >
              <h2 id="nutrition-title">اطلاعات تغذیه‌ای</h2>
              <dl>
                {nutrition.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>

              {recipe.nutrition?.note && (
                <p className="nv-cook-recipe__note">{recipe.nutrition.note}</p>
              )}
            </section>
          )}

          <aside
            className="nv-cook-recipe__closing"
            aria-label="از آشپزخانه‌ی نیلوامون"
          >
            <span className="nv-cook-recipe__closing-star" aria-hidden="true">
              ✦
            </span>
            <p className="nv-cook-recipe__closing-title">از آشپزخانه‌ی نیلوامون</p>
            <p className="nv-cook-recipe__closing-text">
              آشپزی فقط رسیدن به یک بشقاب خوشمزه نیست؛ فرصتی است برای آزمودن
              طعم‌های تازه، یاد گرفتن یک مهارت ساده و لذت بردن از لحظه‌های
              آرام کنار سفره.
            </p>
          </aside>
        </article>

        {related.length > 0 && (
          <SectionTrail
            title="دستورهای مرتبط"
            items={related.map((item) => ({
              label: "دستور پخت",
              title: item.title,
              description: item.summary ?? item.intro ?? "",
              href: `/cooking/recipes/${item.slug}`,
            }))}
          />
        )}
      </div>
    </FortunePageShell>
  );
}
