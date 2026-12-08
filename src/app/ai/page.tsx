import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import SectionIcon from "@/components/sections/SectionIcon";
import {
  SectionHeading,
  SectionNote,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "هوش مصنوعی نیلوا‌مون";
const DESCRIPTION =
  "هوش مصنوعی نیلوا‌مون؛ تعبیر خواب فارسی با مدل‌های زبانی، توضیح نحوه‌ی کار، مسیرهای در دسترس و تجربه‌هایی که به‌تدریج اضافه می‌شوند.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ai" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/ai",
    locale: "fa_IR",
    type: "website",
  },
};

type Capability = {
  icon: string;
  title: string;
  text: string;
  status: "active" | "soon";
  href?: string;
  cta?: string;
};

const CAPABILITIES: Capability[] = [
  {
    icon: "moon",
    title: "تعبیر خواب با هوش مصنوعی",
    text: "خوابت را با کلمات خودت می‌نویسی و پاسخ بر پایه‌ی نمادهای همان خواب ساخته می‌شود؛ با لحنی ملایم و بدون پیش‌بینی قطعی.",
    status: "active",
    href: "/tabir-khab",
    cta: "نوشتن خواب",
  },
  {
    icon: "book",
    title: "کتابخانه‌ی تعبیر خواب",
    text: "مرجعی الفبایی از نمادهای خواب؛ برای وقتی که می‌خواهی بدون نوشتن خواب، درباره‌ی یک نماد بخوانی.",
    status: "active",
    href: "/tabir-khab/library",
    cta: "دیدن کتابخانه",
  },
  {
    icon: "sparkles",
    title: "گفت‌وگوی آزاد با نیلوا",
    text: "پرسش‌های باز و گفت‌وگوی چندمرحله‌ای با شخصیت نیلوا. هنوز فعال نیست و تا آماده شدن، دکمه‌ی ساختگی نمایش داده نمی‌شود.",
    status: "soon",
  },
  {
    icon: "calendar",
    title: "پیشنهادهای شخصی روزانه",
    text: "ترکیب تقویم، علاقه‌ها و تجربه‌های قبلی برای پیشنهاد یک تجربه‌ی مناسب هر روز. در حال طراحی است.",
    status: "soon",
  },
];

const STEPS = [
  {
    number: "۰۱",
    title: "خوابت را می‌نویسی",
    text: "متن خواب به سرور نیلوا می‌رود؛ حداکثر ۵۰۰ حرف، بدون نیاز به حساب کاربری.",
  },
  {
    number: "۰۲",
    title: "نیلوا نمادها را می‌خواند",
    text: "درخواست با یک دستور متنی مشخص به مدل زبانی می‌رسد تا پاسخ فارسی، کوتاه و محتاط بماند.",
  },
  {
    number: "۰۳",
    title: "پاسخ را می‌خوانی",
    text: "نمادهای اصلی، معنای احتمالی و یک توصیه‌ی آرام‌بخش. اگر سرویس در دسترس نباشد، پیام روشن نمایش داده می‌شود.",
  },
];

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "هوش مصنوعی نیلوا‌مون", path: "/ai" },
];

export default function NilvaAiPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "هوش مصنوعی نیلوا‌مون" }]}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/ai",
        })}
      />

      <div className="nv-page nv-page--ai">
        <SectionHero
          tone="ai"
          eyebrow="Nilva AI"
          title="هوش مصنوعی، با لحن نیلوا‌مون"
          lead="نیلوا یک دستیار گفت‌وگوست که برای تجربه‌های این سایت ساخته شده است. فعلاً یک قابلیت واقعی دارد: خواندن خواب تو و نوشتن یک تعبیر نمادین به فارسی."
          meta={["فارسی و راست‌به‌چپ", "بدون حساب کاربری", "پاسخ محتاطانه"]}
          actions={[
            { label: "تعبیر خواب با هوش مصنوعی", href: "/tabir-khab", primary: true },
            { label: "کتابخانه‌ی نمادها", href: "/tabir-khab/library" },
          ]}
        />

        <section className="nv-block">
          <SectionHeading
            eyebrow="قابلیت‌ها"
            title="چه کاری از نیلوا برمی‌آید؟"
            lead="وضعیت هر قابلیت شفاف نوشته شده است؛ چیزی که فعال نیست، دکمه‌ی فعال هم ندارد."
          />

          <div className="nv-caps">
            {CAPABILITIES.map((capability) =>
              capability.status === "active" && capability.href ? (
                <Link
                  key={capability.title}
                  href={capability.href}
                  className="nv-cap nv-cap--active"
                >
                  <span className="nv-cap__icon" aria-hidden="true">
                    <SectionIcon name={capability.icon} size={22} />
                  </span>
                  <span className="nv-cap__status nv-cap__status--active">
                    فعال
                  </span>
                  <h3 className="nv-cap__title">{capability.title}</h3>
                  <p className="nv-cap__text">{capability.text}</p>
                  <span className="nv-cap__cta">
                    {capability.cta}
                    <span aria-hidden="true">←</span>
                  </span>
                </Link>
              ) : (
                <article key={capability.title} className="nv-cap nv-cap--soon">
                  <span className="nv-cap__icon" aria-hidden="true">
                    <SectionIcon name={capability.icon} size={22} />
                  </span>
                  <span className="nv-cap__status">به‌زودی</span>
                  <h3 className="nv-cap__title">{capability.title}</h3>
                  <p className="nv-cap__text">{capability.text}</p>
                </article>
              )
            )}
          </div>
        </section>

        <section className="nv-block" id="how-it-works">
          <SectionHeading
            eyebrow="شفافیت"
            title="پاسخ‌ها چطور ساخته می‌شوند؟"
            lead="نیلوا ادعای خواندن ذهن یا پیش‌بینی آینده ندارد؛ خروجی یک متن تفسیری بر پایه‌ی نمادهاست."
          />

          <ol className="nv-steps-list">
            {STEPS.map((step) => (
              <li key={step.number} className="nv-step">
                <span className="nv-step__num" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <SectionNote title="وضعیت سرویس">
            <p>
              تعبیر خواب با هوش مصنوعی به یک سرویس مدل زبانی متصل است. اگر این
              سرویس هنوز پیکربندی نشده باشد، صفحه‌ی تعبیر خواب به‌جای پاسخ
              ساختگی، پیام روشن «هنوز متصل نیست» نشان می‌دهد. کلیدهای دسترسی
              فقط روی سرور نگه داشته می‌شوند و در مرورگر یا متن صفحه قرار
              نمی‌گیرند.
            </p>
          </SectionNote>
        </section>

        <section className="nv-prose">
          <SectionHeading
            eyebrow="درباره‌ی Nilva AI"
            title="چرا هوش مصنوعی نیلوا با یک چت‌بات عمومی فرق دارد؟"
          />

          <p>
            نیلوا برای فضای این سایت ساخته شده است: زبان فارسی، لحن آرام،
            پرهیز از پیش‌بینی قطعی و تمرکز بر نمادها. دستورهای متنی مدل طوری
            تنظیم شده‌اند که پاسخ کوتاه، محترمانه و بدون ادعای تشخیص یا درمان
            باشد.
          </p>

          <p>
            به همین دلیل، قابلیت‌های تازه فقط وقتی فعال می‌شوند که واقعاً کار
            کنند. صفحه‌ی هر تجربه، وضعیت خودش را نشان می‌دهد و تا آن زمان
            می‌توانی از تعبیر خواب و کتابخانه‌ی نمادها استفاده کنی.
          </p>
        </section>

        <SectionTrail
          title="مسیرهای در دسترس"
          items={[
            {
              label: "هوش مصنوعی",
              title: "تعبیر خواب",
              description: "خوابت را بنویس و تعبیر نمادینش را بگیر.",
              href: "/tabir-khab",
            },
            {
              label: "کتابخانه",
              title: "نمادهای خواب",
              description: "مرور الفبایی نمادها و تعبیرهای ثبت‌شده.",
              href: "/tabir-khab/library",
            },
            {
              label: "روان‌شناسی",
              title: "کتابخانه‌ی روان‌شناسی",
              description: "مقاله‌های آموزشی درباره‌ی ذهن و احساسات.",
              href: "/psychology",
            },
            {
              label: "تقویم",
              title: "تقویم سه‌گانه",
              description: "تاریخ امروز در سه تقویم و ابزار تبدیل تاریخ.",
              href: "/calendar",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
