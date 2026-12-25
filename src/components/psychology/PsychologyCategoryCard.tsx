import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import PsychIcon from "./PsychIcon";

/** کارت دسته‌ی روان‌شناسی با همان ترکیب‌بندی کارت‌های فال صفحه‌ی اصلی. */
export default function PsychologyCategoryCard({
  href,
  icon,
  index,
  title,
  short,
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
  short?: string;
  description: string;
  meta?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}) {
  return (
    <Link href={href} className="nv-psycat">
      {image && (
        <Image
          src={image}
          alt={imageAlt ?? title}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1023px) 46vw, 340px"
          className="nv-psycat__image"
          style={imagePosition ? ({ objectPosition: imagePosition } as React.CSSProperties) : undefined}
        />
      )}

      <span className="nv-psycat__veil" aria-hidden="true" />

      <span className="nv-psycat__top">
        <span className="nv-psycat__icon" aria-hidden="true">
          <PsychIcon name={icon} size={18} strokeWidth={1.8} />
        </span>
        {typeof index === "number" && (
          <span className="nv-psycat__index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </span>

      <span className="nv-psycat__panel">
        <span className="nv-psycat__note">{short ?? "روان‌شناسی"}</span>
        <span className="nv-psycat__title">{title}</span>
        <span className="nv-psycat__text">{description}</span>

        <span className="nv-psycat__foot">
          {meta && <span className="nv-psycat__meta">{meta}</span>}
          <span className="nv-psycat__arrow" aria-hidden="true">
            <ArrowLeft size={15} strokeWidth={1.9} />
          </span>
        </span>
      </span>
    </Link>
  );
}
