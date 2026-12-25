import Image from "next/image";
import Link from "next/link";

import SectionIcon from "./SectionIcon";

type MediaCardProps = {
  href: string;
  title: string;
  summary: string;
  kind: string;
  image?: string;
  imageAlt?: string;
  /** نقطه‌ی تمرکز تصویر (object-position) برای قاب‌بندی درست سوژه. */
  imagePosition?: string;
  meta?: string[];
  icon?: string;
  priority?: boolean;
};

/**
 * کارت تصویری مشترک دستور پخت و مقاله.
 * تصویر بزرگ (نسبت ۴:۳) تا محتوای غذایی/تصویری ارزش بصری داشته باشد.
 * اگر محتوایی تصویر نداشته باشد، به‌جای قاب خالی، نماد موضوع نمایش
 * داده می‌شود.
 */
export default function MediaCard({
  href,
  title,
  summary,
  kind,
  image,
  imageAlt,
  imagePosition,
  meta,
  icon = "book",
  priority = false,
}: MediaCardProps) {
  return (
    <Link href={href} className="nv-media-card">
      <div className="nv-media-card__media">
        {image ? (
          <>
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              priority={priority}
              sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 300px"
              className="nv-media-card__image"
              style={
                imagePosition
                  ? ({ objectPosition: imagePosition } satisfies React.CSSProperties)
                  : undefined
              }
            />
            <span className="nv-media-card__veil" aria-hidden="true" />
          </>
        ) : (
          <span className="nv-media-card__glyph" aria-hidden="true">
            <SectionIcon name={icon} size={44} />
          </span>
        )}

        <span className="nv-media-card__kind">{kind}</span>
      </div>

      <div className="nv-media-card__body">
        <h3 className="nv-media-card__title">{title}</h3>
        <p className="nv-media-card__text">{summary}</p>

        {meta && meta.length > 0 && (
          <p className="nv-media-card__meta">
            {meta.map((item, index) => (
              <span key={item}>
                {index > 0 && (
                  <i className="nv-media-card__dot" aria-hidden="true" />
                )}
                {item}
              </span>
            ))}
          </p>
        )}

        <span className="nv-media-card__cta">خواندن</span>
      </div>
    </Link>
  );
}
