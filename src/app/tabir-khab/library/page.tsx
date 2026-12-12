import type { Metadata } from "next";
import Link from "next/link";

import DreamAlphabet from "@/components/dream/DreamAlphabet";
import DreamLibrarySearch from "@/components/dream/DreamLibrarySearch";
import DreamPagination from "@/components/dream/DreamPagination";
import DreamSymbolGrid from "@/components/dream/DreamSymbolGrid";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import {
  SectionHeading,
  SectionTrail,
} from "@/components/sections/SectionParts";
import {
  dreamCategories,
  dreamImageSrc,
  dreamLetters,
  dreamSymbolName,
  dreamSymbols,
  paginateDreamItems,
  symbolsByCategory,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "کتابخانه‌ی تعبیر خواب؛ نمادها با حروف الفبا";
const DESCRIPTION =
  "کتابخانه‌ی تعبیر خواب نیلوا‌مون؛ نمادهای خواب را بر اساس حروف الفبای فارسی، موضوع یا نام نماد پیدا کن و صفحه‌ی هر نماد را جداگانه بخوان.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tabir-khab/library" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tabir-khab/library",
    locale: "fa_IR",
    type: "website",
  },
};

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "تعبیر خواب", path: "/tabir-khab" },
  { name: "کتابخانه", path: "/tabir-khab/library" },
];

export default function DreamLibraryPage() {
  const catalog = paginateDreamItems(dreamSymbols, 1);
  const searchItems = dreamSymbols.map((symbol) => ({
    slug: symbol.slug,
    name: dreamSymbolName(symbol),
    letter: symbol.letter,
    categoryTitle:
      dreamCategories.find((item) => item.slug === symbol.category)?.title ??
      "نماد خواب",
    image: dreamImageSrc(symbol),
  }));

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "کتابخانه" },
      ]}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/tabir-khab/library",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--dream">
        <SectionHero
          tone="dream"
          eyebrow="کتابخانه‌ی تعبیر خواب"
          title="نمادهای خواب را الفبا به الفبا کشف کن"
          lead="از حرف اول نماد شروع کن یا نامش را بنویس. هر نماد صفحه‌ی مستقل خودش را دارد؛ تصویر، موضوع و نمادهای نزدیکش را می‌بینی و متن تعبیر به‌تدریج و بر پایه‌ی منابع مشخص منتشر می‌شود."
          meta={[
            `${faNumber(dreamSymbols.length)} نماد`,
            `${faNumber(dreamLetters.length)} حرف الفبا`,
            "حداکثر ۱۰ نماد در هر صفحه",
          ]}
          actions={[
            {
              label: "تعبیر خواب با هوش مصنوعی",
              href: "/tabir-khab/ai",
              primary: true,
            },
            { label: "شروع از حروف الفبا", href: "#dream-alphabet" },
          ]}
        />

        <DreamLibrarySearch symbols={searchItems} total={dreamSymbols.length} />

        <DreamAlphabet />

        <section className="nv-dl-section" aria-labelledby="dream-cats-title">
          <SectionHeading
            eyebrow="مرور موضوعی"
            title="نمادها بر اساس موضوع"
            lead="اگر حرف اول نماد را نمی‌دانی، از موضوع شروع کن."
            id="dream-cats-title"
          />

          <ul className="nv-dl-cats">
            {dreamCategories.map((category) => {
              const count = symbolsByCategory(category.slug).length;

              return (
                <li key={category.slug}>
                  <Link
                    href={`/tabir-khab/library/category/${category.slug}`}
                    className="nv-dl-cat"
                  >
                    {category.title}
                    <i>{faNumber(count)}</i>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="nv-dl-section" aria-labelledby="dream-index-title">
          <div className="nv-dl-toolbar">
            <h2 id="dream-index-title" className="nv-dl-toolbar__title">
              نمادهای کتابخانه
            </h2>
            <p className="nv-dl-toolbar__count">
              صفحه‌ی <b>{faNumber(catalog.page)}</b> از{" "}
              <b>{faNumber(catalog.totalPages)}</b>
            </p>
          </div>

          <DreamSymbolGrid symbols={catalog.items} />

          <DreamPagination
            page={catalog.page}
            totalPages={catalog.totalPages}
            total={catalog.total}
            from={catalog.from}
            to={catalog.to}
            basePath="/tabir-khab/library"
          />
        </section>

        <section className="nv-dl-section" id="library-about">
          <SectionHeading
            eyebrow="درباره‌ی کتابخانه"
            title="این کتابخانه چطور ساخته می‌شود؟"
            lead="فهرست نمادها، تصویرها و موضوع‌ها؛ هر نماد صفحه‌ی مستقل خودش را دارد."
          />

          <div className="nv-dl-prose nv-prose">
            <p>
              فهرست نمادها و تصویرهایشان آماده است و هر نماد صفحه‌ی مستقل
              خودش را دارد. متن تعبیر هر نماد جداگانه و بر پایه‌ی منابع مشخص
              وارد می‌شود؛ تا زمانی که متنی منتشر نشده باشد، صفحه‌ی نماد
              وضعیت «در حال آماده‌سازی» را نشان می‌دهد و هیچ تعبیر یا ارجاع
              ساختگی نمایش داده نمی‌شود.
            </p>

            <p>
              اگر خواب مشخصی داری و دنبال خواندن همان خواب هستی، مسیر هوش
              مصنوعی مناسب‌تر است: متن خواب را می‌نویسی و همراه هوشمند
              نیلوا‌مون نمادهای همان خواب را جدا می‌کند. این کتابخانه اما برای شناخت نمادها و
              مقایسه‌ی آن‌ها با هم ساخته شده است.
            </p>
          </div>
        </section>

        <SectionTrail
          title="مسیرهای مرتبط"
          items={[
            {
              label: "هوش مصنوعی",
              title: "تعبیر خواب با هوش مصنوعی",
              description: "خوابت را بنویس و تعبیر نمادینش را بگیر.",
              href: "/tabir-khab/ai",
            },
            {
              label: "روان‌شناسی",
              title: "خواب و ذهن",
              description: "مقاله‌های آموزشی درباره‌ی ذهن و سلامت روان.",
              href: "/psychology",
            },
            {
              label: "فال حافظ",
              title: "فال حافظ نیلوا‌مون",
              description: "یک تجربه‌ی آرام دیگر برای لحظه‌های شهودی.",
              href: "/fal/hafez",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
