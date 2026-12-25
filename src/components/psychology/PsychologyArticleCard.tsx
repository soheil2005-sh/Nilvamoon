import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

import { faNumber } from "@/lib/calendar";
import PsychIcon from "./PsychIcon";

/**
 * کارت مقاله‌ی مشترک صفحه‌ی روان‌شناسی و صفحه‌های دسته‌بندی.
 * تصویر بالا، و عنوان داخل پلاک شیشه‌ای مستقل زیر تصویر؛ بدون متن روی عکس.
 * کارت‌های آزمون می‌توانند نشان، متادیتای آزمون و متن دکمه را هم نمایش دهند.
 */
export default function PsychologyArticleCard({
  href,
  title,
  summary,
  categoryTitle,
  badge,
  icon = "mind",
  image,
  imageAlt,
  readingMinutes,
  metaText,
  ctaLabel,
  priority = false,
}: {
  href: string;
  title: string;
  summary: string;
  categoryTitle?: string;
  badge?: string;
  icon?: string;
  image?: string;
  imageAlt?: string;
  readingMinutes?: number;
  metaText?: string;
  ctaLabel?: string;
  priority?: boolean;
}) {
  const footMeta =
    metaText ??
    (typeof readingMinutes === "number" && readingMinutes > 0
      ? `${faNumber(readingMinutes)} دقیقه مطالعه`
      : null);

  return (
    <Link href={href} className="nv-psy-card">
      <span className="nv-psy-card__media">
        {image ? (
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 92vw, (max-width: 1023px) 46vw, 360px"
            className="nv-psy-card__image"
          />
        ) : (
          <span className="nv-psy-card__fallback" aria-hidden="true">
            <PsychIcon name={icon} size={42} strokeWidth={1.3} />
          </span>
        )}
      </span>

      <span className="nv-psy-card__body">
        <span className="nv-psy-card__plaque">
          {(categoryTitle || badge) && (
            <span className="nv-psy-card__top">
              {categoryTitle && (
                <span className="nv-psy-card__cat">
                  <span className="nv-psy-card__catIcon" aria-hidden="true">
                    <PsychIcon name={icon} size={13} strokeWidth={1.8} />
                  </span>
                  <span>{categoryTitle}</span>
                </span>
              )}
              {badge && <span className="nv-psy-card__badge">{badge}</span>}
            </span>
          )}
          <span className="nv-psy-card__title">{title}</span>
        </span>

        <span className="nv-psy-card__text">{summary}</span>

        <span className="nv-psy-card__foot">
          {footMeta ? (
            <span className="nv-psy-card__mins">
              {!metaText && (
                <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
              )}
              {footMeta}
            </span>
          ) : (
            <span />
          )}
          {ctaLabel ? (
            <span className="nv-psy-card__cta">
              {ctaLabel}
              <span className="nv-psy-card__arrow" aria-hidden="true">
                <ArrowLeft size={15} strokeWidth={1.9} />
              </span>
            </span>
          ) : (
            <span className="nv-psy-card__arrow" aria-hidden="true">
              <ArrowLeft size={15} strokeWidth={1.9} />
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}
