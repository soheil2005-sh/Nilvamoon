import Image from "next/image";
import Link from "next/link";

import SectionIcon from "@/components/sections/SectionIcon";
import type { CookingCategory } from "@/data/cooking";

/**
 * کارت ورود به دسته‌ی آشپزی.
 * ساختار از کارت‌های «تجربه‌های دیگر» در صفحه‌ی اصلی (فال شمع، فال عشق و…)
 * الهام گرفته است: تصویر تمام‌کارت، پوشش شیشه‌ای محو از سمت متن، آیکون
 * شیشه‌ای، عنوان و توضیح روی تصویر و دکمه‌ی شیشه‌ای گرد.
 */
export default function CookingCategoryCard({
  category,
  priority = false,
}: {
  category: CookingCategory;
  priority?: boolean;
}) {
  const href = `/cooking/${category.slug}`;

  return (
    <article className="nv-cook-card" data-category={category.slug}>
      <div className="nv-cook-card__media" aria-hidden="true">
        <Image
          src={category.image}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 639px) 92vw, (max-width: 1039px) 46vw, 360px"
          className="nv-cook-card__image"
          style={category.focus ? { objectPosition: category.focus } : undefined}
        />
        <span className="nv-cook-card__veil" />
      </div>

      <div className="nv-cook-card__content">
        <div className="nv-cook-card__head">
          <span className="nv-cook-card__icon" aria-hidden="true">
            <SectionIcon name={category.icon} size={28} />
          </span>
          <h3 className="nv-cook-card__title">
            <Link href={href} className="nv-cook-card__title-link">
              {category.title}
            </Link>
          </h3>
        </div>

        <p className="nv-cook-card__desc">{category.description}</p>

        <div className="nv-cook-card__actions">
          <Link href={href} className="nv-cook-card__btn">
            ورود
            <span aria-hidden="true">←</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
