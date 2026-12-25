import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/sections/JsonLd";
import {
  SectionBanner,
  SectionCardLink,
  SectionEmpty,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { publishedPsychologyTests } from "@/data/psychology";
import { faNumber } from "@/lib/calendar";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import PsychologyArticleCard from "@/components/psychology/PsychologyArticleCard";

const TITLE = "آزمون‌های روان‌شناسی معتبر";
const DESCRIPTION =
  "بخش آزمون‌های روان‌شناسی نیلوا‌مون؛ توضیح معیارهای انتشار آزمون معتبر، روش نمره‌گذاری شفاف و ساختار آماده برای پرسش‌نامه‌های تأییدشده.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/psychology/tests" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/psychology/tests",
    locale: "fa_IR",
    type: "website",
  },
};

const CRITERIA = [
  {
    icon: "clipboard",
    title: "پرسشنامه‌ی مشخص",
    description:
      "نام آزمون، سازنده، نسخه و منبع پرسش‌نامه باید مشخص باشد؛ متن پرسش‌ها حدس زده نمی‌شود.",
    image: "/images/psychology/tests/tests-overview-source.webp",
    imageAlt: "تصویر منبع و مشخصات پرسش‌نامه‌ی آزمون روان‌شناسی",
  },
  {
    icon: "balance",
    title: "نمره‌گذاری شفاف",
    description:
      "هر گزینه نمره‌ی مشخصی دارد و روش جمع‌بندی و بازه‌های تفسیر از پیش تعریف شده است.",
    image: "/images/psychology/tests/tests-overview-scoring.webp",
    imageAlt: "تصویر نمره‌گذاری شفاف و جمع‌بندی پاسخ‌های پرسش‌نامه",
  },
  {
    icon: "shield",
    title: "تفسیر محتاطانه",
    description:
      "نتیجه به‌عنوان «امتیاز در این پرسشنامه» بیان می‌شود، نه تشخیص بیماری یا برچسب شخصیتی.",
    image: "/images/psychology/tests/tests-overview-interpretation.webp",
    imageAlt: "تصویر تفسیر محتاطانه‌ی نتیجه‌ی آزمون روان‌شناسی",
  },
];

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "روان‌شناسی", path: "/psychology" },
  { name: "آزمون‌ها", path: "/psychology/tests" },
];

export default function PsychologyTestsPage() {
  const tests = publishedPsychologyTests();

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "روان‌شناسی", href: "/psychology" },
        { label: "آزمون‌ها" },
      ]}
    >
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/psychology/tests",
          type: "CollectionPage",
        })}
      />

      <div className="nv-page nv-page--psychology">
        <SectionBanner
          eyebrow="آزمون‌ها و پرسش‌نامه‌ها"
          title="آزمون‌های روان‌شناسی"
          lead="گاهی پاسخ دادن به چند سؤال درست و هدفمند می‌تواند شروع خوبی برای شناخت بهتر ویژگی‌ها، احساسات و الگوهای رفتاری خودتان باشد. اینجا هر آزمون با توضیح هدف، منبع و روش تفسیر منتشر می‌شود."
        />

        <div className="nv-cats nv-cats--three">
          {CRITERIA.map((item, index) => (
            <SectionCardLink
              key={item.title}
              href="/psychology/tests#tests-status"
              icon={item.icon}
              index={index}
              title={item.title}
              description={item.description}
              meta="معیار انتشار"
              image={item.image}
              imageAlt={item.imageAlt}
            />
          ))}
        </div>

        <section className="nv-block" id="tests-status">
          {tests.length === 0 ? (
            <SectionEmpty
              icon="clipboard"
              title="هنوز آزمونی منتشر نشده"
              description="آزمون‌های این بخش فقط با پرسشنامه‌ی معتبر، منبع مشخص و روش تفسیر شفاف منتشر می‌شوند. تا آماده شدن آن‌ها، هیچ پرسش، نمره یا نتیجه‌ای نمایش داده نمی‌شود."
            >
              <Link href="/psychology" className="nv-button">
                بازگشت به کتابخانه‌ی روان‌شناسی
              </Link>
            </SectionEmpty>
          ) : (
            <div className="nv-psy-grid">
              {tests.map((test) => (
                <PsychologyArticleCard
                  key={test.slug}
                  href={`/psychology/tests/${test.slug}`}
                  title={test.title}
                  summary={test.summary}
                  categoryTitle="آزمون روان‌شناسی"
                  badge={test.badge}
                  icon="clipboard"
                  image={`/images/psychology/tests/${test.slug}-card.webp`}
                  imageAlt={test.title}
                  metaText={test.cardMeta}
                  readingMinutes={test.estimatedMinutes}
                  ctaLabel="شروع آزمون"
                />
              ))}
            </div>
          )}
        </section>

        <SectionNote title="در صورت نیاز به کمک فوری" tone="warn">
          <p>
            اگر احساس می‌کنی در خطر فوری هستی یا ممکن است به خودت آسیب بزنی، با
            اورژانس اجتماعی ۱۲۳ تماس بگیر.
          </p>
        </SectionNote>

        <SectionTrail
          title="موضوع‌های مرتبط"
          items={[
            {
              label: "سلامت روان",
              title: "مراقبت از ذهن",
              description: "مقاله‌های آموزشی درباره‌ی سلامت روان.",
              href: "/psychology/salamat-ravan",
            },
            {
              label: "اضطراب",
              title: "اضطراب و استرس",
              description: "شناخت نشانه‌ها و روش‌های آرام‌سازی.",
              href: "/psychology/ezterab-va-estres",
            },
            {
              label: "خودشناسی",
              title: "شناخت خود",
              description: "پرسش‌هایی برای فهم ارزش‌ها و نیازها.",
              href: "/psychology/khodshenasi",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
