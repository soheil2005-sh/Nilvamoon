import type { Metadata } from "next";

import JsonLd from "@/components/sections/JsonLd";
import MediaCard from "@/components/sections/MediaCard";
import SectionHero from "@/components/sections/SectionHero";
import {
  SectionCardLink,
  SectionEmpty,
  SectionFeature,
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  cookingCategories,
  recipes,
  foodArticles,
  categoryContentCount,
} from "@/data/cooking";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "آشپزی، دستور پخت و خواص مواد غذایی";
const DESCRIPTION =
  "بخش آشپزی نیلوا‌مون؛ دستور پخت غذاهای ایرانی و بین‌المللی، صبحانه و دسر، نوشیدنی‌های خانگی و مقاله‌های آموزشی درباره‌ی خواص مواد غذایی و تغذیه.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cooking" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/cooking",
    locale: "fa_IR",
    type: "website",
  },
};

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "آشپزی", path: "/cooking" },
];

export default function CookingPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "آشپزی" }]}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/cooking",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--cooking">
        <SectionHero
          tone="cooking"
          eyebrow="آشپزی و طعم‌های خانگی"
          title="آشپزخانه‌ای برای پختن، فهمیدن و انتخاب بهتر"
          lead="دستورهای گام‌به‌گام، غذای سنتی ایرانی، طعم‌های تازه و مقاله‌هایی درباره‌ی مواد اولیه. هر دستور با فهرست مواد، زمان پخت و مراحل روشن منتشر می‌شود."
          meta={[
            `${faNumber(recipes.length)} دستور منتشرشده`,
            `${faNumber(foodArticles.length)} مقاله`,
            "۸ دسته‌بندی",
          ]}
          actions={[
            { label: "دسته‌بندی‌ها", href: "#cooking-categories", primary: true },
            { label: "خواص مواد غذایی", href: "/cooking/khavas-mavad-ghazayi" },
          ]}
        />

        <section className="nv-block" id="cooking-categories">
          <SectionHeading
            eyebrow="مسیرهای آشپزخانه"
            title="از کدام دسته شروع می‌کنی؟"
            lead="ساختار دسته‌ها طوری چیده شده که بتوانیم دستور و مقاله‌ی تازه را بدون تغییر صفحه اضافه کنیم."
            id="cooking-categories-title"
          />

          <div className="nv-cats">
            {cookingCategories.map((category, index) => {
              const count = categoryContentCount(category.slug);

              return (
                <SectionCardLink
                  key={category.slug}
                  href={`/cooking/${category.slug}`}
                  icon={category.icon}
                  index={index}
                  title={category.title}
                  description={category.description}
                  meta={count > 0 ? `${faNumber(count)} مطلب` : "به‌زودی"}
                />
              );
            })}
          </div>
        </section>

        <SectionFeature
          image="/images/sections/cooking-editorial.jpg"
          imageAlt="میز غذا با برنج زعفرانی، سبزی تازه، انار و گردو در نور طبیعی"
          eyebrow="درباره‌ی این بخش"
          title="آشپزی، بدون ادعاهای درمانی"
          text="اینجا درباره‌ی طعم، روش پخت و ویژگی‌های مواد غذایی می‌خوانی. مقاله‌ها آموزشی‌اند و جای توصیه‌ی پزشک یا متخصص تغذیه را نمی‌گیرند؛ هیچ غذایی به‌عنوان درمان بیماری معرفی نمی‌شود."
          href="/cooking/khavas-mavad-ghazayi"
          hrefLabel="دیدن دسته‌ی خواص مواد غذایی"
        />

        <section className="nv-block">
          <SectionHeading
            eyebrow="تازه‌ترین‌ها"
            title="دستورها و مقاله‌های تازه"
            lead="هر محتوای تازه، اول در همین فهرست دیده می‌شود."
          />

          {recipes.length === 0 && foodArticles.length === 0 ? (
            <SectionEmpty
              icon="pot"
              title="هنوز دستور پختی منتشر نشده"
              description="ساختار دستورها و مقاله‌ها آماده است؛ به‌زودی اولین دستورهای واقعی در همین صفحه منتشر می‌شوند. هیچ دستور ساختگی برای پر کردن صفحه نوشته نمی‌شود."
            />
          ) : (
            <div className="nv-card-grid">
              {recipes.map((recipe, index) => (
                <MediaCard
                  key={recipe.slug}
                  href={`/cooking/recipes/${recipe.slug}`}
                  kind="دستور پخت"
                  icon="pot"
                  title={recipe.title}
                  summary={recipe.summary}
                  image={recipe.image}
                  imageAlt={recipe.imageAlt}
                  priority={index === 0}
                  meta={[recipe.prepTime, recipe.cookTime, recipe.difficulty]}
                />
              ))}

              {foodArticles.map((article) => (
                <MediaCard
                  key={article.slug}
                  href={`/cooking/articles/${article.slug}`}
                  kind="مقاله"
                  icon="leaf"
                  title={article.title}
                  summary={article.summary}
                  image={article.image}
                  imageAlt={article.imageAlt}
                  meta={
                    article.readingMinutes
                      ? [`${faNumber(article.readingMinutes)} دقیقه مطالعه`]
                      : undefined
                  }
                />
              ))}
            </div>
          )}
        </section>

        <SectionNote title="نحوه‌ی انتشار محتوا">
          <p>
            هر دستور پخت با فهرست مواد، مراحل شماره‌دار، زمان آماده‌سازی و پخت،
            تعداد وعده و سطح دشواری منتشر می‌شود. اطلاعات تغذیه‌ای فقط وقتی
            نمایش داده می‌شود که منبع مشخصی داشته باشد. مقاله‌های «خواص مواد
            غذایی» هم با همین قاعده نوشته می‌شوند: آموزشی، بدون وعده‌ی درمان.
          </p>
        </SectionNote>

        <SectionTrail
          title="بخش‌های دیگر نیلوا‌مون"
          items={[
            {
              label: "روان‌شناسی",
              title: "ذهن و عادت‌ها",
              description: "مقاله‌هایی درباره‌ی رابطه‌ی ذهن، عادت و سبک زندگی.",
              href: "/psychology",
            },
            {
              label: "مجله",
              title: "مجله نیلوا‌مون",
              description: "فهرست موضوع‌های مجله و مطالب منتشرشده.",
              href: "/magazine",
            },
            {
              label: "تقویم",
              title: "تقویم سه‌گانه",
              description: "برای برنامه‌ریزی وعده‌ها و مناسبت‌ها.",
              href: "/calendar",
            },
            {
              label: "تعبیر خواب",
              title: "دنیای خواب",
              description: "نگاهی نمادین به خواب‌ها و نشانه‌ها.",
              href: "/tabir-khab",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
