"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { dreamCategories } from "@/data/dream-library";
import { normalizePersian } from "@/lib/text";

type SymbolItem = {
  slug: string;
  term: string;
  summary: string;
  letter: string;
  category: string;
};

export default function DreamLibrarySearch({
  symbols,
}: {
  symbols: SymbolItem[];
}) {
  const [query, setQuery] = useState("");
  const normalized = normalizePersian(query);

  const results = useMemo(() => {
    if (!normalized) return symbols;

    return symbols.filter((symbol) =>
      normalizePersian(`${symbol.term} ${symbol.summary}`).includes(normalized)
    );
  }, [symbols, normalized]);

  const categoryTitle = (slug: string) =>
    dreamCategories.find((category) => category.slug === slug)?.title ?? "نماد";

  return (
    <div className="nv-library">
      <div className="nv-search">
        <label className="nv-search__field">
          <span className="nv-search__icon" aria-hidden="true">
            ⌕
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="دنبال یک نماد بگرد؛ مثلاً آب، ماه، پرنده…"
            aria-label="جست‌وجو در کتابخانه‌ی تعبیر خواب"
          />
          {query && (
            <button
              type="button"
              className="nv-search__clear"
              onClick={() => setQuery("")}
              aria-label="پاک کردن جست‌وجو"
            >
              ×
            </button>
          )}
        </label>

        <p className="nv-search__status" role="status" aria-live="polite">
          {normalized
            ? `${results.length.toLocaleString("fa-IR")} نماد پیدا شد`
            : symbols.length > 0
              ? `${symbols.length.toLocaleString("fa-IR")} نماد در کتابخانه`
              : "کتابخانه در حال آماده‌سازی است."}
        </p>
      </div>

      {results.length > 0 ? (
        <ul className="nv-index">
          {results.map((symbol) => (
            <li key={symbol.slug}>
              <Link
                href={`/tabir-khab/library/symbol/${symbol.slug}`}
                className="nv-index__item"
              >
                <span className="nv-index__letter" aria-hidden="true">
                  {symbol.letter}
                </span>
                <span className="nv-index__body">
                  <strong>{symbol.term}</strong>
                  <small>{symbol.summary}</small>
                </span>
                <span className="nv-index__cat">{categoryTitle(symbol.category)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="nv-empty nv-empty--inline">
          <span className="nv-empty__icon" aria-hidden="true">
            ✦
          </span>
          <h3 className="nv-empty__title">
            {symbols.length === 0
              ? "کتابخانه در حال آماده‌سازی است"
              : "برای این جست‌وجو نمادی پیدا نشد"}
          </h3>
          <p className="nv-empty__text">
            {symbols.length === 0
              ? "تعبیرها به‌تدریج و از منابع معتبر وارد کتابخانه می‌شوند. تا آن زمان می‌توانی خوابت را برای تعبیر با هوش مصنوعی بنویسی."
              : "املای دیگری را امتحان کن یا از حروف الفبا شروع کن."}
          </p>
          <Link href="/tabir-khab" className="nv-button nv-button--primary">
            نوشتن خواب برای تعبیر
          </Link>
        </div>
      )}
    </div>
  );
}
