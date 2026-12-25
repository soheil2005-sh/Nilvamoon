import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import SectionIcon from "./SectionIcon";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  icon,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
  /** آیکون اختیاری کنار برچسب بالای عنوان. */
  icon?: ReactNode;
}) {
  return (
    <header className="nv-head">
      {eyebrow && (
        <p className="nv-head__eyebrow">
          {icon && (
            <span className="nv-head__icon" aria-hidden="true">
              {icon}
            </span>
          )}
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="nv-head__title">
        {title}
      </h2>
      {lead && <p className="nv-head__lead">{lead}</p>}
    </header>
  );
}

export function SectionCardLink({
  href,
  icon,
  index,
  title,
  description,
  meta,
  image,
  imageAlt,
  imagePosition,
}: {
  href: string;
  icon: string;
  index?: number;
  title: string;
  description: string;
  meta?: string;
  /** تصویر پس‌زمینه‌ی کارت؛ اگر نباشد کارت شیشه‌ای ساده می‌ماند. */
  image?: string;
  imageAlt?: string;
  /** نقطه‌ی تمرکز تصویر (object-position)؛ برای هر تصویر جداگانه تنظیم می‌شود. */
  imagePosition?: string;
}) {
  const content = (
    <>
      <h3 className="nv-cat__title">{title}</h3>
      <p className="nv-cat__text">{description}</p>

      <span className="nv-cat__foot">
        {meta && <span className="nv-cat__meta">{meta}</span>}
        <span className="nv-cat__arrow" aria-hidden="true">
          ←
        </span>
      </span>
    </>
  );

  return (
    <Link href={href} className={image ? "nv-cat nv-cat--media" : "nv-cat"}>
      {image && (
        <span className="nv-cat__media">
          <Image
            src={image}
            alt={imageAlt ?? ""}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1023px) 46vw, 340px"
            className="nv-cat__image"
            style={
              imagePosition
                ? ({ objectPosition: imagePosition } satisfies CSSProperties)
                : undefined
            }
          />
        </span>
      )}

      <span className="nv-cat__icon" aria-hidden="true">
        <SectionIcon name={icon} size={20} />
      </span>

      {typeof index === "number" && (
        <span className="nv-cat__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}

      {image ? <div className="nv-cat__body">{content}</div> : content}
    </Link>
  );
}

export function SectionEmpty({
  icon = "book",
  title,
  description,
  children,
}: {
  icon?: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="nv-empty">
      <span className="nv-empty__icon" aria-hidden="true">
        <SectionIcon name={icon} size={26} />
      </span>
      <h3 className="nv-empty__title">{title}</h3>
      <p className="nv-empty__text">{description}</p>
      {children && <div className="nv-empty__extra">{children}</div>}
    </div>
  );
}

/** سربرگ فشرده برای صفحه‌های داخلی مثل دسته‌بندی‌ها. */
export function SectionBanner({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="nv-banner">
      {eyebrow && <p className="nv-banner__eyebrow">{eyebrow}</p>}
      <h1 className="nv-banner__title">{title}</h1>
      {lead && <p className="nv-banner__lead">{lead}</p>}
      {children}
    </header>
  );
}

/** لینک‌های موضوعی بین بخش‌ها (بدون تغییر ظاهر صفحه‌ی اصلی). */
export function SectionTrail({
  title,
  items,
}: {
  title: string;
  items: { title: string; description: string; href: string; label?: string }[];
}) {
  return (
    <nav className="nv-trail" aria-label={title}>
      <h2 className="nv-trail__title">{title}</h2>

      <div className="nv-trail__grid">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="nv-trail__item">
            <span className="nv-trail__label">{item.label ?? "بخش مرتبط"}</span>
            <strong>{item.title}</strong>
            <small>{item.description}</small>
            <span className="nv-trail__arrow" aria-hidden="true">
              ←
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

/** پنل ویژه با عکس موجود پروژه؛ برای معرفی موضوعی بخش. */
export function SectionFeature({
  image,
  imageAlt,
  eyebrow,
  title,
  text,
  href,
  hrefLabel,
}: {
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  hrefLabel: string;
}) {
  return (
    <article className="nv-feature">
      <div className="nv-feature__media">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 767px) 92vw, 480px"
          className="nv-feature__image"
        />
        <span className="nv-feature__veil" aria-hidden="true" />
      </div>

      <div className="nv-feature__body">
        <p className="nv-feature__eyebrow">{eyebrow}</p>
        <h3 className="nv-feature__title">{title}</h3>
        <p className="nv-feature__text">{text}</p>
        <Link href={href} className="nv-feature__link">
          {hrefLabel}
          <span aria-hidden="true">←</span>
        </Link>
      </div>
    </article>
  );
}

/** یادداشت شیشه‌ای برای توضیح‌ها، منابع و سلب مسئولیت. */
export function SectionNote({
  title,
  children,
  tone = "soft",
}: {
  title: string;
  children: ReactNode;
  tone?: "soft" | "warn";
}) {
  return (
    <aside className={`nv-note nv-note--${tone}`}>
      <p className="nv-note__title">
        <span aria-hidden="true">✦</span>
        {title}
      </p>
      <div className="nv-note__body">{children}</div>
    </aside>
  );
}
