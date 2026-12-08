import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/sections/JsonLd";
import { SectionNote, SectionTrail } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  getCookingCategory,
  getRecipe,
  relatedRecipes,
} from "@/data/cooking";
import {
  breadcrumbJsonLd,
  persianDurationToIso,
  recipeJsonLd,
} from "@/lib/seo";

/* مسیر بدون محتوای منتشرشده به‌صورت درخواستی رندر می‌شود. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

/*
  تا وقتی حداقل یک دستور واقعی منتشر نشده، این مسیر به‌صورت درخواستی
  رندر می‌شود. Next 16 با Cache Components اجازه‌ی generateStaticParams
  خالی نمی‌دهد و ما هم برای راضی کردن بیلد، محتوای ساختگی اضافه نمی‌کنیم.
*/

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);

  if (!recipe) return {};

  return {
    title: `${recipe.title} | دستور پخت نیلوا‌مون`,
    description: recipe.summary,
    alternates: { canonical: `/cooking/recipes/${recipe.slug}` },
    openGraph: {
      title: recipe.title,
      description: recipe.summary,
      url: `/cooking/recipes/${recipe.slug}`,
      locale: "fa_IR",
      type: "article",
      images: [{ url: recipe.image, alt: recipe.imageAlt }],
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

  const ingredients = recipe.ingredients.flatMap((group) => group.items);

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
          description: recipe.summary,
          path,
          image: recipe.image,
          prepTime: persianDurationToIso(recipe.prepTime) ?? "",
          cookTime: persianDurationToIso(recipe.cookTime) ?? "",
          servings: recipe.servings,
          ingredients,
          steps: recipe.steps,
          publishedAt: recipe.publishedAt,
        })}
      />

      <div className="nv-page nv-page--cooking">
        <article className="nv-recipe">
          <header className="nv-recipe__head">
            {category && (
              <Link href={`/cooking/${category.slug}`} className="nv-badge">
                {category.title}
              </Link>
            )}

            <h1 className="nv-recipe__title">{recipe.title}</h1>
            <p className="nv-recipe__summary">{recipe.summary}</p>

            <dl className="nv-facts">
              <div>
                <dt>آماده‌سازی</dt>
                <dd>{recipe.prepTime}</dd>
              </div>
              <div>
                <dt>پخت</dt>
                <dd>{recipe.cookTime}</dd>
              </div>
              <div>
                <dt>به اندازه‌ی</dt>
                <dd>{recipe.servings}</dd>
              </div>
              <div>
                <dt>سطح</dt>
                <dd>{recipe.difficulty}</dd>
              </div>
            </dl>
          </header>

          <div className="nv-recipe__media">
            <Image
              src={recipe.image}
              alt={recipe.imageAlt}
              fill
              priority
              sizes="(max-width: 767px) 92vw, 900px"
              className="nv-recipe__image"
            />
          </div>

          <p className="nv-recipe__intro">{recipe.intro}</p>

          <div className="nv-recipe__body">
            <aside className="nv-ingredients" aria-labelledby="ingredients-title">
              <h2 id="ingredients-title">مواد اولیه</h2>

              {recipe.ingredients.map((group, index) => (
                <div key={group.title ?? index} className="nv-ingredients__group">
                  {group.title && <h3>{group.title}</h3>}
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </aside>

            <section className="nv-steps" aria-labelledby="steps-title">
              <h2 id="steps-title">مراحل پخت</h2>

              <ol>
                {recipe.steps.map((step, index) => (
                  <li key={step}>
                    <span className="nv-steps__num" aria-hidden="true">
                      {(index + 1).toLocaleString("fa-IR")}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {recipe.tips && recipe.tips.length > 0 && (
            <section className="nv-recipe__tips" aria-labelledby="tips-title">
              <h2 id="tips-title">نکته‌های پخت</h2>
              <ul>
                {recipe.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          )}

          {recipe.nutrition && (
            <section className="nv-nutrition" aria-labelledby="nutrition-title">
              <h2 id="nutrition-title">اطلاعات تغذیه‌ای</h2>
              <dl>
                {recipe.nutrition.calories && (
                  <div>
                    <dt>انرژی</dt>
                    <dd>{recipe.nutrition.calories}</dd>
                  </div>
                )}
                {recipe.nutrition.protein && (
                  <div>
                    <dt>پروتئین</dt>
                    <dd>{recipe.nutrition.protein}</dd>
                  </div>
                )}
                {recipe.nutrition.carbs && (
                  <div>
                    <dt>کربوهیدرات</dt>
                    <dd>{recipe.nutrition.carbs}</dd>
                  </div>
                )}
                {recipe.nutrition.fat && (
                  <div>
                    <dt>چربی</dt>
                    <dd>{recipe.nutrition.fat}</dd>
                  </div>
                )}
              </dl>

              {recipe.nutrition.note && (
                <p className="nv-nutrition__note">{recipe.nutrition.note}</p>
              )}
            </section>
          )}

          <SectionNote title="یادآوری">
            <p>
              این دستور جنبه‌ی آموزشی دارد. اگر محدودیت غذایی یا بیماری خاصی
              داری، درباره‌ی مواد اولیه با پزشک یا متخصص تغذیه مشورت کن.
            </p>
          </SectionNote>
        </article>

        {related.length > 0 && (
          <SectionTrail
            title="دستورهای مرتبط"
            items={related.map((item) => ({
              label: "دستور پخت",
              title: item.title,
              description: item.summary,
              href: `/cooking/recipes/${item.slug}`,
            }))}
          />
        )}
      </div>
    </FortunePageShell>
  );
}
