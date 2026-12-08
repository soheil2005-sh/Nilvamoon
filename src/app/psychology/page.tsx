import type { Metadata } from "next";
import Link from "next/link";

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
  psychologyArticles,
  psychologyCategories,
  psychologyArticlesInCategory,
  publishedPsychologyTests,
} from "@/data/psychology";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "روان‌شناسی، سلامت روان و خودشناسی";
const DESCRIPTION =
  "کتابخانه‌ی روان‌شناسی نیلوا‌مون؛ مقاله‌های آموزشی درباره‌ی اضطراب، افسردگی، رابطه‌ها، عزت‌نفس و رشد فردی، همراه با ساختار آزمون‌های معتبر روان‌شناسی.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/psychology" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/psychology",
    locale: "fa_IR",
    type: "website",
  },
};

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "روان‌شناسی", path: "/psychology" },
];

export default function PsychologyPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "روان‌شناسی" }]}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/psychology",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--psychology">
        <SectionHero
          tone="psychology"
          eyebrow="روان‌شناسی و خودشناسی"
          title="جایی آرام برای فهمیدن ذهن خودت"
          lead="مقاله‌های آموزشی درباره‌ی احساسات، اضطراب، رابطه‌ها و رشد فردی؛ با زبانی روشن و بدون وعده‌های بزرگ. آزمون‌ها فقط با پرسش‌نامه‌ی معتبر و روش نمره‌گذاری شفاف منتشر می‌شوند."
          meta={[
            `${faNumber(psychologyCategories.length)} دسته‌بندی`,
            `${faNumber(psychologyArticles.length)} مقاله منتشرشده`,
            "آزمون‌های معتبر",
          ]}
          actions={[
            { label: "مقاله‌ها", href: "#psychology-articles", primary: true },
            { label: "آزمون‌های روان‌شناسی", href: "/psychology/tests" },
          ]}
        />

        <section className="nv-block">
          <SectionHeading
            eyebrow="کتابخانه‌ی موضوعی"
            title="موضوع‌ها را انتخاب کن"
            lead="ساختار دسته‌ها مستقل از طراحی است؛ می‌توانیم موضوعی اضافه، حذف یا تغییر نام بدهیم بدون اینکه صفحه بازطراحی شود."
            id="psychology-categories-title"
          />

          <div className="nv-cats">
            {psychologyCategories.map((category, index) => {
              const count = psychologyArticlesInCategory(category.slug).length;

              return (
                <SectionCardLink
                  key={category.slug}
                  href={
                    category.slug === "testhaye-ravanshenasi"
                      ? "/psychology/tests"
                      : `/psychology/${category.slug}`
                  }
                  icon={category.icon}
                  index={index}
                  title={category.title}
                  description={category.description}
                  meta={count > 0 ? `${faNumber(count)} مقاله` : "به‌زودی"}
                />
              );
            })}
          </div>
        </section>

        <SectionFeature
          image="/images/sections/psychology-calm.jpg"
          imageAlt="فرم‌های نرم و شیشه‌ای در فضایی آرام با رنگ‌های ملایم"
          eyebrow="روان‌شناسی، با احتیاط"
          title="متن آموزشی، نه تشخیص"
          text="مطالب این بخش برای فهم بهتر مفاهیم روان‌شناختی نوشته می‌شوند. هیچ مقاله‌ای ادعا نمی‌کند وضعیت تو را تشخیص می‌دهد و جای ارزیابی تخصصی را نمی‌گیرد."
          href="/psychology/salamat-ravan"
          hrefLabel="دیدن دسته‌ی سلامت روان"
        />

        <section className="nv-block" id="psychology-tests">
          <SectionHeading
            eyebrow="آزمون‌ها"
            title="آزمون‌های روان‌شناسی، با پرسش‌نامه‌ی معتبر"
            lead="آزمون‌های این بخش فقط وقتی منتشر می‌شوند که پرسش‌نامه، منبع و روش نمره‌گذاری آن‌ها مشخص و تأییدشده باشد."
          />

          <div className="nv-callout">
            <div className="nv-callout__body">
              <h3>ساختار آزمون‌ها آماده است</h3>
              <p>
                صفحه‌ی آزمون‌ها، قالب اجرای پرسش‌ها و محاسبه‌ی نمره ساخته
                شده‌اند؛ اما هیچ پرسش، کلید نمره‌گذاری یا تفسیر ساختگی در سایت
                وجود ندارد. پرسش‌نامه‌های واقعی پس از دریافت متن معتبر از سوی
                متخصص، در همین ساختار منتشر می‌شوند.
              </p>
            </div>

            <Link href="/psychology/tests" className="nv-button nv-button--primary">
              وضعیت آزمون‌ها
            </Link>
          </div>

          {publishedPsychologyTests().length === 0 && (
            <SectionEmpty
              icon="clipboard"
              title="هنوز آزمونی منتشر نشده"
              description="تا زمانی که پرسش‌نامه‌ی معتبر و روش نمره‌گذاری مشخصی آماده نشود، هیچ آزمونی نمایش داده نمی‌شود. این تصمیم عمدی است تا نتیجه‌ای گمراه‌کننده به دست کاربر نرسد."
            />
          )}
        </section>

        <section className="nv-block" id="psychology-articles">
          <SectionHeading
            eyebrow="تازه‌ترین مقاله‌ها"
            title="مقاله‌های منتشرشده"
            lead="هر مقاله‌ی تازه اول در همین فهرست دیده می‌شود."
          />

          {psychologyArticles.length === 0 ? (
            <SectionEmpty
              icon="mind"
              title="اولین مقاله در راه است"
              description="دسته‌بندی‌ها و قالب مقاله آماده‌اند. به‌جای پر کردن صفحه با متن بی‌محتوا، مقاله‌های واقعی یکی‌یکی منتشر می‌شوند."
            />
          ) : (
            <div className="nv-card-grid">
              {psychologyArticles.map((article) => (
                <MediaCard
                  key={article.slug}
                  href={`/psychology/articles/${article.slug}`}
                  kind="مقاله"
                  icon="mind"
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

        <SectionNote title="اگر حالت نگرانت می‌کند">
          <p>
            مطالب روان‌شناسی نیلوا‌مون آموزشی‌اند و جای مشاوره یا درمان را
            نمی‌گیرند. اگر نشانه‌هایی مثل افت شدید خلق، بی‌خوابی طولانی،
            اضطراب شدید یا فکر آسیب به خود داری، با یک متخصص سلامت روان یا
            اورژانس اجتماعی (۱۲۳) تماس بگیر. این صفحه جای کمک فوری نیست.
          </p>
        </SectionNote>

        <SectionTrail
          title="بخش‌های دیگر نیلوا‌مون"
          items={[
            {
              label: "آزمون‌ها",
              title: "ساختار آزمون‌های روان‌شناسی",
              description: "توضیح می‌دهیم آزمون معتبر چه ویژگی‌هایی دارد.",
              href: "/psychology/tests",
            },
            {
              label: "تعبیر خواب",
              title: "دنیای خواب و نمادها",
              description: "خواندن نمادین خواب‌ها به‌عنوان متن الهام‌بخش.",
              href: "/tabir-khab",
            },
            {
              label: "فال عشق",
              title: "نگاهی به رابطه‌ها",
              description: "یک تجربه‌ی نمادین درباره‌ی احساسات و رابطه.",
              href: "/fal/love",
            },
            {
              label: "آشپزی",
              title: "تغذیه و سبک زندگی",
              description: "مقاله‌های آشپزی با نگاه آموزشی و بی‌ادعا.",
              href: "/cooking",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
