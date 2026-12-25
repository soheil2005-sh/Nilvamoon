import Image from "next/image";

import PsychIcon from "./PsychIcon";

/**
 * تصویر شاخص مقاله؛ قاب واضح با محو تدریجی به سمت پایین.
 * پلاک شیشه‌ای موضوع در مرکز افقی تصویر نمایش داده می‌شود؛ عنوان مقاله
 * یک‌بار زیر تصویر در سربرگ مقاله قرار می‌گیرد.
 */
export default function PsychologyFeatureImage({
  src,
  alt,
  icon = "mind",
  topic,
}: {
  src?: string;
  alt?: string;
  icon?: string;
  topic?: string;
}) {
  return (
    <figure className="nv-psy-feature">
      <div className="nv-psy-feature__frame">
        {src ? (
          <Image
            src={src}
            alt={alt ?? ""}
            fill
            priority
            sizes="(max-width: 767px) 94vw, 900px"
            className="nv-psy-feature__image"
          />
        ) : (
          <span className="nv-psy-feature__fallback" aria-hidden="true">
            <PsychIcon name={icon} size={64} strokeWidth={1.2} />
          </span>
        )}

        <span className="nv-psy-feature__fade" aria-hidden="true" />
        <span className="nv-psy-feature__glint" aria-hidden="true" />

        {topic && (
          <figcaption className="nv-psy-feature__plaque">
            <span className="nv-psy-feature__plaqueIcon" aria-hidden="true">
              <PsychIcon name={icon} size={17} strokeWidth={1.8} />
            </span>
            <span className="nv-psy-feature__plaqueText">
              <span className="nv-psy-feature__plaqueLabel">موضوع</span>
              <span className="nv-psy-feature__plaqueTitle">{topic}</span>
            </span>
          </figcaption>
        )}
      </div>
    </figure>
  );
}
