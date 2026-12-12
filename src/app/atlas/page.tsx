import type { Metadata } from "next";
import Link from "next/link";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import SectionIcon from "@/components/sections/SectionIcon";
import { SectionHeading } from "@/components/sections/SectionParts";
import SectionHero from "@/components/sections/SectionHero";
import {
  dreamCategoryTitle,
  dreamLetters,
  dreamSymbolName,
  dreamSymbols,
  symbolsByLetter,
} from "@/data/dream-library";
import { ATLAS_CATEGORIES } from "@/data/symbol-atlas";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

import "./atlas.css";

const TITLE = "اطلس نمادها؛ معنی نمادهای کهن، خواب و تاروت";
const DESCRIPTION =
  "اطلس نشانه‌های نیلوا‌مون؛ معنی نمادهای کهن و اسطوره‌ای، نمادهای خواب مثل آب و آینه، و نمادهای تاروت مثل ماه و خورشید.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/atlas" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/atlas",
    locale: "fa_IR",
    type: "website",
  },
};

const ENTRY_MARKS = ["الف", "ب", "ج"] as const;

/* فقط حرف‌هایی که نماد واقعی دارند، به ترتیب الفبای کتابخانه. */
const LETTER_GROUPS = dreamLetters
  .map((letter) => ({
    letter,
    symbols: symbolsByLetter(letter.letter),
  }))
  .filter((group) => group.symbols.length > 0);

export default function AtlasPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "اطلس نمادها" }]}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "اطلس نمادها", path: "/atlas" },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/atlas",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--atlas">
        <SectionHero
          tone="dream"
          eyebrow="اطلس نشانه‌ها"
          title="هر نشانه، داستان و روایتی برای کشف دارد"
          lead="از نمادهای کهن و اسطوره‌ای تا تصویرهای خواب و کارت‌های تاروت؛ در این اطلس سه خانواده‌ی نماد کنار هم آمده‌اند و فهرست کامل نمادهای خواب هم با ترتیب الفبا در ادامه می‌آید."
          meta={["سه خانواده‌ی نماد", `${faNumber(dreamSymbols.length)} نماد خواب`, "مرور الفبایی"]}
          actions={[
            { label: "کتابخانه‌ی نمادهای خواب", href: "/tabir-khab/library", primary: true },
            { label: "تعبیر خواب با هوش مصنوعی", href: "/tabir-khab/ai" },
          ]}
        />

        <nav className="nv-atlas-tabs" aria-label="دسته‌بندی‌های اطلس">
          {ATLAS_CATEGORIES.map((category) => (
            <a key={category.id} href={`#${category.id}`} className="nv-atlas-tab">
              <span className="nv-atlas-tab__num" aria-hidden="true">
                {category.number}
              </span>
              {category.tab}
            </a>
          ))}
          <a href="#dream-symbols" className="nv-atlas-tab nv-atlas-tab--all">
            فهرست نمادهای خواب
          </a>
        </nav>

        {ATLAS_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="nv-atlas-block"
            aria-labelledby={`atlas-${category.id}-title`}
          >
            <SectionHeading
              eyebrow={`${category.number} — ${category.tab}`}
              title={category.heading}
              lead={category.summary}
              id={`atlas-${category.id}-title`}
            />

            <p className="nv-atlas-era">{category.era}</p>

            <ul className="nv-atlas-entries">
              {category.entries.map((entry, index) => (
                <li key={entry.name} className="nv-atlas-entry">
                  <span className="nv-atlas-entry__mark" aria-hidden="true">
                    {ENTRY_MARKS[index]}
                  </span>
                  <div>
                    <h3 className="nv-atlas-entry__title">{entry.name}</h3>
                    <p className="nv-atlas-entry__text">{entry.meaning}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section
          id="dream-symbols"
          className="nv-atlas-block nv-atlas-symbols-block"
          aria-labelledby="atlas-dream-symbols-title"
        >
          <SectionHeading
            eyebrow="فهرست نمادهای خواب"
            title="نماد خوابت را بر اساس حرف اول پیدا کن"
            lead={`${faNumber(
              dreamSymbols.length
            )} نماد خواب در کتابخانه‌ی نیلوا‌مون ثبت شده است. حرف اول را انتخاب کن یا مستقیم روی نام نماد بزن تا صفحه‌ی کاملش را ببینی.`}
            id="atlas-dream-symbols-title"
          />

          <nav className="nv-atlas-alpha" aria-label="حروف الفبای نمادهای خواب">
            {LETTER_GROUPS.map(({ letter, symbols }) => (
              <a
                key={letter.slug}
                href={`#atlas-letter-${letter.slug}`}
                className="nv-atlas-alpha__link"
                aria-label={`نمادهای خواب با حرف ${letter.letter}، ${faNumber(symbols.length)} نماد`}
              >
                <span className="nv-atlas-alpha__letter">{letter.letter}</span>
                <span className="nv-atlas-alpha__count">{faNumber(symbols.length)}</span>
              </a>
            ))}
          </nav>

          {LETTER_GROUPS.map(({ letter, symbols }) => (
            <div
              key={letter.slug}
              id={`atlas-letter-${letter.slug}`}
              className="nv-atlas-letter"
            >
              <div className="nv-atlas-letter__head">
                <span className="nv-atlas-letter__badge" aria-hidden="true">
                  {letter.letter}
                </span>
                <h3 className="nv-atlas-letter__title">
                  حرف {letter.letter}
                  <small>{faNumber(symbols.length)} نماد</small>
                </h3>
                <Link
                  href={`/tabir-khab/library/letter/${letter.slug}`}
                  className="nv-atlas-letter__archive"
                >
                  آرشیو این حرف
                  <span aria-hidden="true">←</span>
                </Link>
              </div>

              <ul className="nv-atlas-symbols">
                {symbols.map((symbol) => (
                  <li key={symbol.slug}>
                    <Link
                      href={`/tabir-khab/library/symbol/${symbol.slug}`}
                      className="nv-atlas-symbol"
                    >
                      <span className="nv-atlas-symbol__name">
                        {dreamSymbolName(symbol)}
                      </span>
                      <span className="nv-atlas-symbol__cat">
                        {dreamCategoryTitle(symbol.category)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="nv-atlas-next" aria-label="مسیرهای مرتبط با نمادها">
          <Link href="/tabir-khab/library" className="nv-atlas-next__link">
            <span className="nv-atlas-next__icon" aria-hidden="true">
              <SectionIcon name="book" size={22} />
            </span>
            <span>
              <strong>کتابخانه‌ی نمادهای خواب</strong>
              <small>نمادها را بر اساس حروف الفبا و موضوع مرور کن.</small>
            </span>
            <span className="nv-atlas-next__arrow" aria-hidden="true">
              ←
            </span>
          </Link>

          <Link href="/fal/tarot" className="nv-atlas-next__link">
            <span className="nv-atlas-next__icon" aria-hidden="true">
              <SectionIcon name="sparkles" size={22} />
            </span>
            <span>
              <strong>فال تاروت</strong>
              <small>نمادهای کارت‌ها را در یک تجربه‌ی کامل ببین.</small>
            </span>
            <span className="nv-atlas-next__arrow" aria-hidden="true">
              ←
            </span>
          </Link>
        </section>
      </div>
    </FortunePageShell>
  );
}
