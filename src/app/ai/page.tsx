import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import SectionIcon from "@/components/sections/SectionIcon";
import {
  SectionHeading,
  SectionTrail,
} from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "همراه هوشمند نیلوا‌مون | گفت‌وگو، تعبیر خواب و خودشناسی";
const DESCRIPTION =
  "همراه هوشمند نیلوا‌مون برای گفت‌وگو درباره‌ی خواب‌ها، احساسات و پرسش‌های روزمره؛ فارسی، آرام و در دسترس همه.";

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
  href: string;
  cta: string;
};

const CAPABILITIES: Capability[] = [
  {
    icon: "sparkles",
    title: "گفت‌وگو درباره‌ی هر چیزی",
    text: "یک سؤال ساده داری یا فکری ذهنت را مشغول کرده؟ همان‌طور که برای یک دوست می‌نویسی، بنویس و پاسخ روشن بگیر.",
    href: "/tabir-khab/ai",
    cta: "شروع گفت‌وگو",
  },
  {
    icon: "moon",
    title: "تعبیر خواب",
    text: "خوابت را با جزئیاتی که یادت مانده تعریف کن؛ همراه هوشمند نمادهای اصلی را جدا می‌کند و برداشت‌های احتمالی را توضیح می‌دهد.",
    href: "/tabir-khab/ai",
    cta: "نوشتن خواب",
  },
  {
    icon: "book",
    title: "روان‌شناسی و خودشناسی",
    text: "درباره‌ی احساسات، عادت‌ها و رابطه‌هایت گفت‌وگو کن؛ پاسخ‌ها با لحنی آرام و بدون قضاوت نوشته می‌شوند.",
    href: "/psychology",
    cta: "مطالب خودشناسی",
  },
  {
    icon: "chat",
    title: "گفت‌وگوی احساسی و همراهی",
    text: "وقتی حال دلت خوب نیست، می‌توانی حرف بزنی. همراه هوشمند گوش می‌دهد و با جمله‌هایی آرام همراهت می‌شود.",
    href: "/tabir-khab/ai",
    cta: "گفت‌وگو درباره‌ی احساسات",
  },
];

const STEPS = [
  {
    number: "۰۱",
    title: "بنویس",
    text: "خوابت، سؤالت یا حسی که درگیرت کرده را با زبان خودت بنویس. نیازی به جمله‌بندی مرتب نیست.",
  },
  {
    number: "۰۲",
    title: "پاسخ بگیر",
    text: "همراه هوشمند نیلوا‌مون پاسخ را به فارسی و مرحله‌به‌مرحله می‌نویسد؛ می‌توانی جزئیات بیشتری اضافه کنی.",
  },
  {
    number: "۰۳",
    title: "گفت‌وگو را ادامه بده",
    text: "پرسش تکمیلی بپرس یا موضوع تازه‌ای باز کن. هر گفت‌وگو از نو شروع می‌شود و جایی ذخیره نمی‌شود.",
  },
];

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "همراه هوشمند نیلوا‌مون", path: "/ai" },
];

export default function AiCompanionPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "همراه هوشمند نیلوا‌مون" }]}>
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
          eyebrow="همراه هوشمند نیلوا‌مون"
          title="یک همراه برای حرف زدن، فهمیدن و کشف کردن"
          lead="همراه هوشمند نیلوا‌مون برای گفت‌وگو ساخته شده است؛ درباره‌ی خواب‌ها، احساسات، پرسش‌های روزمره و چیزهایی که می‌خواهی درباره‌ی خودت بهتر بدانی. فارسی، آرام و بدون قضاوت."
          meta={["فارسی و راست‌به‌چپ", "بدون حساب کاربری", "دو پاسخ رایگان در هر ۲۴ ساعت"]}
          actions={[
            {
              label: "شروع گفت‌وگو با هوش مصنوعی",
              href: "/tabir-khab/ai",
              primary: true,
            },
            { label: "کتابخانه‌ی نمادهای خواب", href: "/tabir-khab/library" },
          ]}
        />

        <section className="nv-block" id="capabilities">
          <SectionHeading
            eyebrow="قابلیت‌ها"
            title="همراه هوشمند نیلوا‌مون چه کارهایی انجام می‌دهد؟"
            lead="همه‌ی این چهار مسیر همین حالا در دسترس‌اند و از یک گفت‌وگوی ساده شروع می‌شوند."
          />

          <div className="nv-caps">
            {CAPABILITIES.map((capability) => (
              <Link
                key={capability.title}
                href={capability.href}
                className="nv-cap nv-cap--active"
              >
                <span className="nv-cap__icon" aria-hidden="true">
                  <SectionIcon name={capability.icon} size={22} />
                </span>
                <h3 className="nv-cap__title">{capability.title}</h3>
                <p className="nv-cap__text">{capability.text}</p>
                <span className="nv-cap__cta">
                  {capability.cta}
                  <span aria-hidden="true">←</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="nv-block" id="how-it-works">
          <SectionHeading
            eyebrow="شروع ساده"
            title="چطور با همراه هوشمند گفت‌وگو کنی؟"
            lead="سه قدم کوتاه؛ از همان صفحه‌ی گفت‌وگو شروع می‌شود."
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
        </section>

        <section className="nv-prose">
          <SectionHeading
            eyebrow="درباره‌ی همراه هوشمند نیلوا‌مون"
            title="چرا این همراه بخشی از نیلوا‌مون است؟"
          />

          <p>
            همراه هوشمند نیلوا‌مون همان مسیر آرام سایت را ادامه می‌دهد: زبان
            فارسی، لحن محترمانه و تمرکز بر فهمیدن به‌جای پیش‌بینی. می‌توانی
            خوابت را برایش تعریف کنی، درباره‌ی احساسی که درگیرت کرده حرف بزنی
            یا فقط یک سؤال روزمره بپرسی.
          </p>

          <p>
            گفت‌وگو در همان صفحه می‌ماند و با بستن صفحه پاک می‌شود. هر کاربر در
            هر ۲۴ ساعت دو پاسخ رایگان دارد و این سهمیه با شروع گفت‌وگوی تازه یا
            رفرش صفحه برنمی‌گردد.
          </p>
        </section>

        <SectionTrail
          title="مسیرهای مرتبط"
          items={[
            {
              label: "خواب",
              title: "تعبیر خواب با هوش مصنوعی",
              description: "خوابت را بنویس و برداشت نمادینش را با همراه هوشمند بخوان.",
              href: "/tabir-khab/ai",
            },
            {
              label: "کتابخانه",
              title: "نمادهای خواب",
              description: "مرور الفبایی نمادها و تعبیرهای ثبت‌شده.",
              href: "/tabir-khab/library",
            },
            {
              label: "نمادها",
              title: "اطلس نمادها",
              description: "معنی نمادهای کهن، خواب و تاروت در یک صفحه.",
              href: "/atlas",
            },
            {
              label: "روان‌شناسی",
              title: "کتابخانه‌ی روان‌شناسی",
              description: "مقاله‌های آموزشی درباره‌ی ذهن و احساسات.",
              href: "/psychology",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
