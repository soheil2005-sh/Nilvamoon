import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import PsychIcon from "@/components/psychology/PsychIcon";
import PsychologyArticleCard from "@/components/psychology/PsychologyArticleCard";
import PsychologyCategoryCard from "@/components/psychology/PsychologyCategoryCard";
import {
  SectionEmpty,
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import {
  psychologyArticles,
  psychologyCategories,
  psychologyCategoryHref,
  publishedPsychologyTests,
} from "@/data/psychology";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "روان‌شناسی و خودشناسی";
const DESCRIPTION =
  "دنیای روان‌شناسی نیلوا‌مون؛ مقاله‌ها و راهنماهایی ساده و معتبر درباره‌ی ذهن، احساسات، اضطراب، افسردگی، رابطه‌ها، اعتمادبه‌نفس و رشد فردی.";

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
  const testsCategory = psychologyCategories.find(
    (category) => category.slug === "testhaye-ravanshenasi"
  );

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
          title="دنیای روان‌شناسی نیلوا‌مون؛ جایی برای شناخت بهتر خودت و زندگی آرام‌تر"
          lead="اینجا می‌تونی درباره ذهن، احساسات و رفتارهای خودت بیشتر بدونی. از شناخت و مدیریت اضطراب و افسردگی گرفته تا افزایش اعتمادبه‌نفس، بهبود روابط عاطفی، سلامت روان و رشد فردی."
          meta={[
            `${faNumber(psychologyCategories.length)} دسته‌بندی`,
            `${faNumber(psychologyArticles.length)} مقاله منتشرشده`,
            "آزمون‌های روان‌شناسی",
          ]}
          actions={[
            { label: "مقاله‌ها", href: "#psychology-articles", primary: true },
            { label: "آزمون‌های روان‌شناسی", href: "/psychology/tests" },
          ]}
        >
          <p className="nv-hero__lead">
            در نیلوا‌مون تلاش می‌کنیم مفاهیم روان‌شناسی رو با زبانی ساده، صمیمی
            و بر پایه اطلاعات معتبر توضیح بدیم؛ تا بتونی خودت، احساساتت و
            الگوهای رفتاری‌ات رو بهتر بشناسی و برای تغییرهای مثبت قدم برداری.
          </p>
          <p className="nv-hero__lead">
            همچنین می‌تونی با آزمون‌ها و پرسش‌نامه‌های روان‌شناسی معتبر، شناخت
            بیشتری از ویژگی‌ها و وضعیت خودت به دست بیاری.
          </p>
        </SectionHero>

        <section className="nv-block" id="psychology-categories">
          <SectionHeading
            eyebrow="کتابخانه روان‌شناسی"
            icon={<PsychIcon name="book" size={14} strokeWidth={1.9} />}
            title="بخشی رو انتخاب کن که دوست داری بیشتر درباره‌اش بدونی"
            lead="از شناخت ذهن و شخصیت گرفته تا رابطه‌ها، اضطراب، اعتمادبه‌نفس و رشد فردی؛ هر بخش فرصتیه برای اینکه موضوعات مختلف زندگی رو از نگاه روان‌شناسی بهتر بشناسی."
            id="psychology-categories-title"
          />

          <div className="nv-cats">
            {psychologyCategories.map((category, index) => {
              const count = psychologyArticles.filter(
                (article) => article.category === category.slug
              ).length;

              return (
                <PsychologyCategoryCard
                  key={category.slug}
                  href={psychologyCategoryHref(category.slug)}
                  icon={category.icon}
                  index={index}
                  title={category.title}
                  short={category.short}
                  description={category.description}
                  meta={count > 0 ? `${faNumber(count)} مقاله` : undefined}
                  image={category.image}
                  imageAlt={category.imageAlt}
                  imagePosition={category.imagePosition}
                />
              );
            })}
          </div>

          <p className="nv-section-quote">
            گاهی اولین قدم برای بهتر شدن، اینه که بفهمیم دقیقاً چه چیزی درون ما
            می‌گذره.
          </p>
        </section>

        <section className="nv-block" aria-labelledby="psychology-ethics-title">
          <div className="nv-psy-panel nv-psy-panel--ethics">
            <span className="nv-psy-panel__icon" aria-hidden="true">
              <PsychIcon name="shield" size={22} strokeWidth={1.7} />
            </span>
            <p className="nv-psy-panel__eyebrow">مسئولیت آموزشی</p>
            <h2 id="psychology-ethics-title" className="nv-psy-panel__title">
              روان‌شناسی، برای شناخت بهتر؛ نه قضاوت کردن خودت
            </h2>
            <span className="nv-psy-panel__rule" aria-hidden="true" />

            <div className="nv-psy-panel__body">
              <p>
                مطالب نیلوا‌مون با هدف افزایش آگاهی و شناخت بهتر مفاهیم
                روان‌شناسی منتشر می‌شن. این مطالب می‌تونن بهت کمک کنن احساسات و
                رفتارهای خودت رو بهتر درک کنی، اما جای تشخیص، مشاوره یا درمان
                تخصصی رو نمی‌گیرن.
              </p>
              <p>
                اگر با مشکلی طولانی‌مدت یا نشانه‌هایی روبه‌رو هستی که زندگی
                روزمره‌ات رو تحت تأثیر قرار داده، کمک گرفتن از روان‌شناس یا
                روان‌پزشک می‌تونه قدم مهمی باشه.
              </p>
            </div>

            <div className="nv-psy-panel__actions">
              <Link
                href="/psychology/salamat-ravan"
                className="nv-button nv-button--primary"
              >
                مشاهده مطالب سلامت روان
              </Link>
            </div>
          </div>
        </section>

        <section className="nv-block" id="psychology-tests">
          <div className="nv-psy-panel nv-psy-panel--tests">
            <span className="nv-psy-panel__icon" aria-hidden="true">
              <PsychIcon name="clipboard" size={22} strokeWidth={1.7} />
            </span>
            <p className="nv-psy-panel__eyebrow">آزمون‌ها و پرسش‌نامه‌ها</p>
            <h2 className="nv-psy-panel__title">
              با آزمون‌های روان‌شناسی، شناخت بیشتری از خودت پیدا کن
            </h2>
            <span className="nv-psy-panel__rule" aria-hidden="true" />
            <div className="nv-psy-panel__body">
              <p>
                گاهی پاسخ دادن به چند سؤال درست و هدفمند می‌تونه شروع خوبی برای
                شناخت بهتر ویژگی‌ها، احساسات و الگوهای رفتاری خودت باشه.
              </p>
              <p>
                در این بخش آزمون‌ها و پرسش‌نامه‌های روان‌شناسی همراه با توضیح
                هدف، منبع و روش تفسیر ارائه می‌شن تا بدونی هر آزمون دقیقاً چه
                چیزی رو بررسی می‌کنه و نتیجه‌اش چه معنایی داره.
              </p>
            </div>
          </div>

          <div className="nv-psy-tests-wrap">
            {testsCategory?.image && (
              <PsychologyCategoryCard
                href="/psychology/tests"
                icon="clipboard"
                title="آزمون‌ها و پرسش‌نامه‌های معتبر"
                short="تست‌های روان‌شناسی"
                description="هر آزمون با منبع مشخص، روش نمره‌گذاری و توضیح تفسیر منتشر می‌شود؛ نه یک نتیجه‌ی سرگرم‌کننده بدون پشتوانه."
                meta="معیارهای انتشار"
                image={testsCategory.image}
                imageAlt={testsCategory.imageAlt ?? testsCategory.title}
                imagePosition={testsCategory.imagePosition}
              />
            )}

            {publishedPsychologyTests().length === 0 && (
              <SectionEmpty
                icon="clipboard"
                title="هنوز آزمونی منتشر نشده"
                description="آزمون‌های این بخش فقط با پرسش‌نامه‌ی معتبر، منبع مشخص و روش تفسیر شفاف منتشر می‌شن. تا آماده شدن آن‌ها، هیچ پرسش، نمره یا نتیجه‌ای نمایش داده نمی‌شود. یک آزمون آنلاین هم جای ارزیابی تخصصی را نمی‌گیرد."
              >
                <Link href="/psychology/tests" className="nv-button">
                  معیارهای انتشار آزمون‌ها
                </Link>
              </SectionEmpty>
            )}
          </div>
        </section>

        <section className="nv-block" id="psychology-articles">
          <SectionHeading
            eyebrow="تازه‌ترین مقاله‌ها"
            icon={<PsychIcon name="book" size={14} strokeWidth={1.9} />}
            title="تازه‌ترین مقاله‌های روان‌شناسی"
            lead="اینجا می‌تونی مقاله‌های تازه نیلوا‌مون درباره روان‌شناسی، سلامت روان، روابط عاطفی، خودشناسی و رشد فردی رو دنبال کنی."
          />

          {psychologyArticles.length === 0 ? (
            <SectionEmpty
              icon="mind"
              title="اولین مقاله‌ها در راه‌اند"
              description="داریم مطالب این بخش رو با دقت آماده می‌کنیم تا هر مقاله اطلاعات مفید و قابل اعتمادی برای شناخت بهتر خودت در اختیارت بذاره."
            />
          ) : (
            <div className="nv-psy-grid">
              {psychologyArticles.map((article, index) => {
                const category = psychologyCategories.find(
                  (item) => item.slug === article.category
                );

                return (
                  <PsychologyArticleCard
                    key={article.slug}
                    href={`/psychology/articles/${article.slug}`}
                    title={article.title}
                    summary={article.summary}
                    categoryTitle={category?.title}
                    icon={category?.icon}
                    image={article.image}
                    imageAlt={article.imageAlt}
                    readingMinutes={article.readingMinutes}
                    priority={index < 2}
                  />
                );
              })}
            </div>
          )}
        </section>

        <section className="nv-block" aria-labelledby="psychology-support-title">
          <SectionHeading
            id="psychology-support-title"
            icon={<PsychIcon name="heart" size={14} strokeWidth={1.9} />}
            title="اگر این روزها حالت خوب نیست، لازم نیست تنهایی از پسش بربیای"
          />

          <div className="nv-psy-panel nv-psy-panel--soft">
            <div className="nv-psy-panel__body">
              <p>
                اگر مدتیه با اضطراب شدید، افت خلق، بی‌خوابی طولانی یا افکاری
                روبه‌رو هستی که کنترلشون برات دشواره، صحبت با یک متخصص سلامت
                روان می‌تونه کمک‌کننده باشه.
              </p>
            </div>
          </div>

          <SectionNote title="در موقعیت فوری" tone="warn">
            <p>
              اگر احتمال می‌دی به خودت یا فرد دیگری آسیب برسونی، منتظر بهتر
              شدن شرایط نمون و از خدمات اورژانسی محل زندگی‌ات کمک بگیر. در
              ایران می‌تونی با اورژانس اجتماعی (۱۲۳) هم تماس بگیری.
            </p>
          </SectionNote>
        </section>

        <SectionTrail
          title="بخش‌های دیگر نیلوا‌مون"
          items={[
            {
              label: "آزمون‌ها",
              title: "آزمون‌های روان‌شناسی معتبر",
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
