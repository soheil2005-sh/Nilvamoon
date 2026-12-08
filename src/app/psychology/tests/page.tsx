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
    title: "پرسش‌نامه‌ی مشخص",
    description:
      "نام آزمون، سازنده، نسخه و منبع پرسش‌نامه باید مشخص باشد؛ متن پرسش‌ها حدس زده نمی‌شود.",
  },
  {
    icon: "balance",
    title: "نمره‌گذاری شفاف",
    description:
      "هر گزینه نمره‌ی مشخصی دارد و روش جمع‌بندی و بازه‌های تفسیر از پیش تعریف شده است.",
  },
  {
    icon: "shield",
    title: "تفسیر محتاطانه",
    description:
      "نتیجه به‌عنوان «امتیاز در این پرسش‌نامه» بیان می‌شود، نه تشخیص بیماری یا برچسب شخصیتی.",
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
          eyebrow="ارزیابی روان‌شناختی"
          title="آزمون‌های روان‌شناسی"
          lead="اینجا آزمون‌هایی منتشر می‌شوند که پرسش‌نامه و روش نمره‌گذاری آن‌ها مشخص است. تا آماده شدن آن‌ها، به‌جای نمایش آزمون نیمه‌کاره، معیارها و ساختار را می‌بینی."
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
            />
          ))}
        </div>

        <section className="nv-block" id="tests-status">
          {tests.length === 0 ? (
            <SectionEmpty
              icon="clipboard"
              title="در حال آماده‌سازی"
              description="پرسش‌نامه‌های نهایی هنوز دریافت و تأیید نشده‌اند. به همین دلیل هیچ آزمونی در سایت فعال نیست و هیچ نمره یا تفسیری نمایش داده نمی‌شود. به‌محض آماده شدن متن معتبر، آزمون‌ها در همین صفحه و با همان قالب اجرا می‌شوند."
            >
              <Link href="/psychology" className="nv-button">
                بازگشت به کتابخانه‌ی روان‌شناسی
              </Link>
            </SectionEmpty>
          ) : (
            <ul className="nv-index">
              {tests.map((test) => (
                <li key={test.slug}>
                  <Link
                    href={`/psychology/tests/${test.slug}`}
                    className="nv-index__item"
                  >
                    <span className="nv-index__body">
                      <strong>{test.title}</strong>
                      <small>{test.summary}</small>
                    </span>
                    <span className="nv-index__cat">
                      {faNumber(test.questions.length)} پرسش
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <SectionNote title="این آزمون‌ها چه چیزی نیستند" tone="warn">
          <p>
            هیچ آزمونی در نیلوا‌مون تشخیص افسردگی، اضطراب یا اختلال روانی
            نمی‌دهد. نتیجه‌ی یک پرسش‌نامه فقط یک امتیاز است و تفسیر آن باید
            کنار ارزیابی متخصص خوانده شود. اگر در وضعیت بحرانی هستی، همین حالا
            با اورژانس اجتماعی (۱۲۳) یا یک متخصص سلامت روان تماس بگیر.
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
