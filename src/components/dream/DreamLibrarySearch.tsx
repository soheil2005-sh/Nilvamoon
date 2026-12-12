"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";

import SectionIcon from "@/components/sections/SectionIcon";
import { normalizePersian } from "@/lib/text";

export type DreamSearchItem = {
  slug: string;
  /** نام کامل و بدون ابهام، مثل «شیر (حیوان)» */
  name: string;
  letter: string;
  categoryTitle: string;
  image: string;
};

const SUGGESTIONS = ["آب", "مار", "شمع", "خانه", "شیر"];

/**
 * جست‌وجوی کتابخانه.
 * نرمال‌سازی فارسی «آ/ا»، «ی/ي» و نیم‌فاصله را یکسان می‌کند تا
 * جست‌وجوی «اب» هم «آب» را پیدا کند. نتیجه‌ها مستقیم به صفحه‌ی نماد
 * می‌روند و با کلید Enter اولین نتیجه باز می‌شود.
 */
export default function DreamLibrarySearch({
  symbols,
  total,
}: {
  symbols: DreamSearchItem[];
  total: number;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const listId = useId();
  const normalized = normalizePersian(query);
  const faTotal = total.toLocaleString("fa-IR");

  const results = useMemo(() => {
    if (!normalized) return [];

    return symbols
      .filter((symbol) =>
        normalizePersian(
          `${symbol.name} ${symbol.categoryTitle} ${symbol.letter} ${symbol.slug}`
        ).includes(normalized)
      )
      .slice(0, 8);
  }, [symbols, normalized]);

  function openFirstResult() {
    const first = results[0];
    if (first) router.push(`/tabir-khab/library/symbol/${first.slug}`);
  }

  return (
    <section className="nv-dl-search" aria-labelledby="dream-search-title">
      <h2 id="dream-search-title" className="sr-only">
        جست‌وجو در نمادهای خواب
      </h2>

      <div className="nv-dl-search__panel">
        <label className="nv-dl-search__field">
          <span className="nv-dl-search__icon" aria-hidden="true">
            <SectionIcon name="search" size={18} />
          </span>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                openFirstResult();
              }
            }}
            placeholder="نام نماد را بنویس؛ مثلاً آب، مار، شمع…"
            aria-label="جست‌وجو در کتابخانه‌ی تعبیر خواب"
            aria-controls={listId}
            autoComplete="off"
          />

          {query ? (
            <button
              type="button"
              className="nv-dl-search__clear"
              onClick={() => setQuery("")}
              aria-label="پاک کردن جست‌وجو"
            >
              ×
            </button>
          ) : null}
        </label>

        <div className="nv-dl-search__foot">
          <ul className="nv-dl-search__chips">
            <li className="nv-dl-search__chips-label">پیشنهاد:</li>
            {SUGGESTIONS.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="nv-dl-search__chip"
                  onClick={() => setQuery(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          <p className="nv-dl-search__status" role="status" aria-live="polite">
            {normalized ? (
              <>
                <b>{results.length.toLocaleString("fa-IR")}</b> نماد برای «
                {query.trim()}»
              </>
            ) : (
              <>
                <b>{faTotal}</b> نماد در کتابخانه
              </>
            )}
          </p>
        </div>

        {normalized ? (
          results.length > 0 ? (
            <ul id={listId} className="nv-dl-results">
              {results.map((symbol) => (
                <li key={symbol.slug}>
                  <Link
                    href={`/tabir-khab/library/symbol/${symbol.slug}`}
                    className="nv-dl-result"
                  >
                    <span className="nv-dl-result__thumb">
                      <Image
                        src={symbol.image}
                        alt=""
                        fill
                        sizes="46px"
                        className="nv-dl-result__thumb-img"
                      />
                    </span>
                    <span className="nv-dl-result__body">
                      <span className="nv-dl-result__name">{symbol.name}</span>
                      <span className="nv-dl-result__meta">
                        {symbol.categoryTitle} · حرف {symbol.letter}
                      </span>
                    </span>
                    <span className="nv-dl-result__arrow" aria-hidden="true">
                      ←
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="nv-dl-noresult" id={listId}>
              <strong>برای این جست‌وجو نمادی پیدا نشد</strong>
              <p>
                املای دیگری را امتحان کن یا از حروف الفبا شروع کن. بخشی از
                نمادها هم به‌تدریج به کتابخانه اضافه می‌شوند.
              </p>
              <Link href="#dream-alphabet">رفتن به فهرست حروف</Link>
            </div>
          )
        ) : null}
      </div>
    </section>
  );
}
