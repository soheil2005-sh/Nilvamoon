import Link from "next/link";

import { atlasSymbolHref, type AtlasSymbol } from "@/data/atlas";

import AtlasSymbolMedia from "./AtlasSymbolMedia";

export default function AtlasSymbolCard({
  symbol,
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 300px",
}: {
  symbol: AtlasSymbol;
  sizes?: string;
}) {
  return (
    <Link href={atlasSymbolHref(symbol)} className="nv-atlas-card">
      <AtlasSymbolMedia symbol={symbol} sizes={sizes} />

      <span className="nv-atlas-card__body">
        <h3 className="nv-atlas-card__title">{symbol.name}</h3>
        <p className="nv-atlas-card__text">{symbol.shortDescription}</p>

        <span className="nv-atlas-card__more">
          خواندن پرونده‌ی نماد
          <span aria-hidden="true">←</span>
        </span>
      </span>
    </Link>
  );
}
