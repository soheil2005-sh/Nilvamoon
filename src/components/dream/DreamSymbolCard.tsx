import Image from "next/image";
import Link from "next/link";

import {
  dreamCategoryTitle,
  dreamImageSrc,
  dreamSymbolCardTitle,
  dreamSymbolName,
  type DreamSymbol,
} from "@/data/dream-library";

/**
 * کارت نماد خواب.
 * کل کارت یک لینک است و دکمه‌ی «مشاهده تعبیر کامل» فقط ظاهر دکمه را دارد؛
 * بنابراین هیچ لینک تودرتویی ساخته نمی‌شود و HTML معتبر می‌ماند.
 */
export default function DreamSymbolCard({
  symbol,
  priority = false,
}: {
  symbol: DreamSymbol;
  priority?: boolean;
}) {
  const name = dreamSymbolName(symbol);
  const cardTitle = dreamSymbolCardTitle(symbol);
  const href = `/tabir-khab/library/symbol/${symbol.slug}`;

  return (
    <article className="nv-dl-card">
      <Link
        href={href}
        className="nv-dl-card__link"
        aria-label={`${name}؛ مشاهده تعبیر کامل`}
      >
        <span className="nv-dl-card__media">
          <Image
            src={dreamImageSrc(symbol)}
            alt={`تصویر نماد ${name}`}
            fill
            sizes="(max-width: 619px) 132px, (max-width: 1000px) 46vw, 330px"
            className="nv-dl-card__img"
            priority={priority}
          />
          <span className="nv-dl-card__letter" aria-hidden="true">
            {symbol.letter}
          </span>
        </span>

        <span className="nv-dl-card__body">
          <span className="nv-dl-card__meta">
            <span className="nv-dl-card__cat">
              {dreamCategoryTitle(symbol.category)}
            </span>
            <span className="nv-dl-card__dot" aria-hidden="true">
              ·
            </span>
            <span>کتابخانه‌ی تعبیر خواب</span>
          </span>

          <h3 className="nv-dl-card__name">{name}</h3>
          <span className="nv-dl-card__title">{cardTitle}</span>

          {symbol.excerpt ? (
            <span className="nv-dl-card__excerpt">{symbol.excerpt}</span>
          ) : null}

          <span className="nv-dl-card__cta">
            مشاهده تعبیر کامل
            <span aria-hidden="true">←</span>
          </span>
        </span>
      </Link>
    </article>
  );
}
