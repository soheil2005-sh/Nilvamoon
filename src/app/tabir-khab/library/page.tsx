import type { Metadata } from "next";

import DreamAlphabet from "@/components/dream/DreamAlphabet";
import DreamLibrarySearch from "@/components/dream/DreamLibrarySearch";
import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import {
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  dreamCategories,
  dreamSymbols,
  symbolsByCategory,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "کتابخانه‌ی تعبیر خواب با حروف الفبا";
const DESCRIPTION =
  "کتابخانه‌ی تعبیر خواب نیلوا‌مون؛ مرور نمادهای خواب بر اساس حروف الفبای فارسی، جست‌وجوی نمادها و خواندن تعبیر هر نشانه از منابع معتبر.";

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
          title="نمادها را بر اساس حروف الفبا پیدا کن"
          lead="این کتابخانه برای خواندن آرام نمادهای خواب ساخته شده است. هر نماد صفحه‌ی خودش را دارد و می‌توانی از حرف اول یا جست‌وجو شروع کنی."
          meta={["۳۲ حرف الفبا", "جست‌وجوی نماد", "منابع مشخص"]}
          actions={[
            {
              label: "تعبیر خواب با هوش مصنوعی",
              href: "/tabir-khab#dream-ai",
              primary: true,
            },
            { label: "درباره‌ی این کتابخانه", href: "#library-about" },
          ]}
        />

        <DreamLibrarySearch
          symbols={dreamSymbols.map((symbol) => ({
            slug: symbol.slug,
            term: symbol.term,
            summary: symbol.summary,
            letter: symbol.letter,
            category: symbol.category,
          }))}
        />

        <DreamAlphabet />

        <section className="nv-block">
          <SectionHeading
            eyebrow="دسته‌بندی موضوعی"
            title="نمادها بر اساس موضوع"
            lead="اگر حرف اول نماد را نمی‌دانی، از موضوع شروع کن."
          />

          <ul className="nv-chips nv-chips--wide">
            {dreamCategories.map((category) => {
              const count = symbolsByCategory(category.slug).length;

              return (
                <li key={category.slug}>
                  <span className="nv-chip">
                    {category.title}
                    <i>{count > 0 ? faNumber(count) : "به‌زودی"}</i>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="library-about" className="nv-prose">
          <SectionHeading
            eyebrow="درباره‌ی کتابخانه"
            title="چرا کتابخانه‌ی تعبیر خواب جدا از هوش مصنوعی است؟"
            lead="این دو مسیر یک کار نمی‌کنند و به همین دلیل از هم جدا شده‌اند."
          />

          <p>
            تعبیر با هوش مصنوعی برای خوابِ مشخصِ توست: متن خواب را می‌نویسی و
            پاسخ بر پایه‌ی نمادهای همان متن ساخته می‌شود. کتابخانه اما مرجعی
            برای خواندن است؛ هر نماد یک صفحه‌ی مستقل دارد و می‌توانی بدون
            نوشتن خواب، درباره‌ی معنای نمادها بخوانی.
          </p>

          <p>
            تعبیرهای این کتابخانه به‌تدریج و بر پایه‌ی منابع مشخص وارد می‌شوند.
            تا زمانی که یک نماد متن معتبری نداشته باشد، صفحه‌ای برای آن ساخته
            نمی‌شود؛ به این ترتیب کتابخانه با محتوای ساختگی پر نمی‌شود.
          </p>

          <SectionNote title="تعبیر خواب جای مشورت تخصصی نیست">
            <p>
              خواندن نمادها جنبه‌ی فرهنگی، سرگرمی و الهام دارد. اگر خواب‌های
              ناراحت‌کننده یا تکرارشونده می‌بینی، صحبت با یک متخصص سلامت روان
              می‌تواند کمک‌کننده‌تر از جست‌وجوی نمادها باشد.
            </p>
          </SectionNote>
        </section>

        <SectionTrail
          title="مسیرهای مرتبط"
          items={[
            {
              label: "هوش مصنوعی",
              title: "تعبیر خواب با هوش مصنوعی",
              description: "خوابت را بنویس و تعبیر نمادینش را بگیر.",
              href: "/tabir-khab",
            },
            {
              label: "نیلوا AI",
              title: "هوش مصنوعی نیلوا‌مون",
              description: "توضیح قابلیت‌های هوش مصنوعی و مسیرهای آن.",
              href: "/ai",
            },
            {
              label: "روان‌شناسی",
              title: "خواب و ذهن",
              description: "مقاله‌های آموزشی درباره‌ی ذهن و سلامت روان.",
              href: "/psychology",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
