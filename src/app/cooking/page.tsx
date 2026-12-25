import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CookingCategoryCard from "@/components/cooking/CookingCategoryCard";
import RecipeCard from "@/components/cooking/RecipeCard";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import MediaCard from "@/components/sections/MediaCard";
import SectionIcon from "@/components/sections/SectionIcon";
import {
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import {
  cookingCategories,
  foodArticles,
  recipes,
} from "@/data/cooking";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "دنیای آشپزی نیلوامون | دستورهای ایرانی و بین‌المللی";
const DESCRIPTION =
  "از عطر غذاهای اصیل ایرانی تا طعم‌های تازه‌ی جهان؛ در بخش آشپزی نیلوامون دستورهای خوشمزه را کشف کن، یاد بگیر و با سلیقه‌ی خودت آشپزی کن.";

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
  const hasContent = recipes.length > 0 || foodArticles.length > 0;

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

      <div className="nv-page nv-page--cooking nv-cook">
        <section className="nv-cook-hero" aria-labelledby="cooking-hero-title">
          <div className="nv-cook-hero__media">
            <Image
              src="/images/cooking/cooking-iranian.webp"
              alt="سفره‌ی خوش‌رنگ غذاهای ایرانی در نور گرم طبیعی"
              fill
              priority
              sizes="(max-width: 1152px) 92vw, 1088px"
              className="nv-cook-hero__image"
              style={{ objectPosition: "center 55%" }}
            />
            <span className="nv-cook-hero__veil" aria-hidden="true" />

            <div className="nv-cook-hero__plate">
              <div className="nv-cook-hero__plate-inner">
                <span className="nv-cook-hero__star" aria-hidden="true">
                  ✦
                </span>
                <p className="nv-cook-hero__name">آشپزی نیلوامون</p>
                <span className="nv-cook-hero__rule" aria-hidden="true" />
                <p className="nv-cook-hero__sub">از عطر خانه تا طعم‌های جهان</p>
              </div>
            </div>
          </div>

          <div className="nv-cook-hero__body">
            <p className="nv-cook-hero__eyebrow">آشپزخانه‌ی نیلوامون</p>
            <h1 id="cooking-hero-title" className="nv-cook-hero__title">
              دنیای آشپزی نیلوامون
            </h1>
            <p className="nv-cook-hero__lead">
              از عطر غذاهای اصیل ایرانی تا طعم‌های تازه‌ی جهان؛ اینجا می‌توانی
              دستورهای خوشمزه را کشف کنی، یاد بگیری و با سلیقه‌ی خودت آشپزی کنی.
            </p>

            <ul className="nv-cook-hero__meta" aria-label="ویژگی‌های بخش آشپزی">
              <li>
                <span aria-hidden="true">✦</span>
                {faNumber(cookingCategories.length)} دسته‌بندی
              </li>
              <li>
                <span aria-hidden="true">✦</span>
                دستورهای مرحله‌به‌مرحله
              </li>
              <li>
                <span aria-hidden="true">✦</span>
                طعم‌های ایرانی و جهانی
              </li>
            </ul>

            <div className="nv-cook-hero__actions">
              <a href="#cooking-categories" className="nv-cook-btn nv-cook-btn--primary">
                دیدن دسته‌بندی‌ها
                <span aria-hidden="true">←</span>
              </a>
              <Link href="/cooking/iranian" className="nv-cook-btn">
                شروع از آشپزی ایرانی
              </Link>
            </div>
          </div>
        </section>

        <section
          className="nv-cook-section"
          id="cooking-categories"
          aria-labelledby="cooking-categories-title"
        >
          <SectionHeading
            eyebrow="دسته‌بندی‌های آشپزی"
            icon={<SectionIcon name="pot" size={14} />}
            title="از کدام آشپزخانه شروع می‌کنی؟"
            lead="شش دنیای متفاوت از طعم‌ها؛ دسته‌ی دلخواهت را انتخاب کن و دستورهای آن را ببین."
            id="cooking-categories-title"
          />

          <div className="nv-cook-grid">
            {cookingCategories.map((category, index) => (
              <CookingCategoryCard
                key={category.slug}
                category={category}
                priority={index < 2}
              />
            ))}
          </div>
        </section>

        <section
          className="nv-cook-section"
          id="cooking-latest"
          aria-labelledby="cooking-latest-title"
        >
          <SectionHeading
            eyebrow="تازه‌ترین‌ها"
            icon={<SectionIcon name="sparkles" size={14} />}
            title="دستورها و مقاله‌های تازه"
            lead="هر محتوای تازه، اول در همین فهرست دیده می‌شود."
            id="cooking-latest-title"
          />

          {hasContent ? (
            <div className="nv-cook-grid">
              {recipes.map((recipe, index) => (
                <RecipeCard
                  key={recipe.slug}
                  recipe={recipe}
                  priority={index === 0}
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
          ) : (
            <div className="nv-cook-empty">
              <span className="nv-cook-empty__icon" aria-hidden="true">
                <SectionIcon name="pot" size={26} />
              </span>
              <h3 className="nv-cook-empty__title">هنوز دستوری منتشر نشده</h3>
              <p className="nv-cook-empty__text">
                ساختار دستورها و مقاله‌ها آماده است؛ اولین دستورها و مقاله‌های
                واقعی به‌زودی همین‌جا نمایش داده می‌شوند. برای پر کردن صفحه هیچ
                دستور ساختگی نوشته نمی‌شود.
              </p>
              <div className="nv-cook-empty__actions">
                <a
                  href="#cooking-categories"
                  className="nv-cook-btn nv-cook-btn--primary"
                >
                  دیدن دسته‌بندی‌ها
                  <span aria-hidden="true">←</span>
                </a>
              </div>
            </div>
          )}
        </section>

        <SectionNote title="نحوه‌ی انتشار محتوا">
          <p>
            هر دستور پخت با فهرست مواد، مراحل شماره‌دار، زمان آماده‌سازی و پخت،
            تعداد وعده و سطح دشواری منتشر می‌شود. اطلاعات تغذیه‌ای فقط وقتی
            نمایش داده می‌شود که منبع مشخصی داشته باشد و مقاله‌های تغذیه‌ای
            آموزشی‌اند، بدون وعده‌ی درمان.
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
