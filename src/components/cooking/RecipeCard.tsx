import Image from "next/image";
import Link from "next/link";

import SectionIcon from "@/components/sections/SectionIcon";
import type { Recipe } from "@/data/cooking";

/**
 * کارت فشرده‌ی دستور پخت برای فهرست‌ها.
 * فقط اطلاعاتی را نشان می‌دهد که واقعاً برای دستور ثبت شده است.
 */
export default function RecipeCard({
  recipe,
  priority = false,
}: {
  recipe: Recipe;
  priority?: boolean;
}) {
  const meta = [recipe.prepTime, recipe.cookTime, recipe.difficulty].filter(
    (item): item is string => Boolean(item),
  );

  return (
    <Link
      href={`/cooking/recipes/${recipe.slug}`}
      className="nv-cook-recipe-card"
    >
      <span className="nv-cook-recipe-card__media">
        {recipe.image ? (
          <>
            <Image
              src={recipe.image}
              alt={recipe.imageAlt ?? recipe.title}
              fill
              priority={priority}
              sizes="(max-width: 639px) 92vw, (max-width: 1039px) 46vw, 360px"
              className="nv-cook-recipe-card__image"
            />
            <span className="nv-cook-recipe-card__veil" aria-hidden="true" />
          </>
        ) : (
          <span className="nv-cook-recipe-card__glyph" aria-hidden="true">
            <SectionIcon name="pot" size={40} />
          </span>
        )}
      </span>

      <span className="nv-cook-recipe-card__body">
        <strong className="nv-cook-recipe-card__title">{recipe.title}</strong>
        {recipe.summary && (
          <span className="nv-cook-recipe-card__text">{recipe.summary}</span>
        )}

        {meta.length > 0 && (
          <span className="nv-cook-recipe-card__meta">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        )}

        <span className="nv-cook-recipe-card__cta">
          دیدن دستور
          <span aria-hidden="true">←</span>
        </span>
      </span>
    </Link>
  );
}
