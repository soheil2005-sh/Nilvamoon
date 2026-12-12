import DreamSymbolCard from "./DreamSymbolCard";
import type { DreamSymbol } from "@/data/dream-library";

/** شبکه‌ی کارت نمادها؛ همین جزء در کتابخانه، آرشیو حرف و آرشیو موضوع استفاده می‌شود. */
export default function DreamSymbolGrid({
  symbols,
}: {
  symbols: DreamSymbol[];
}) {
  return (
    <ul className="nv-dl-grid">
      {symbols.map((symbol, index) => (
        <li key={symbol.slug} className="nv-dl-grid__item">
          <DreamSymbolCard symbol={symbol} priority={index < 3} />
        </li>
      ))}
    </ul>
  );
}
