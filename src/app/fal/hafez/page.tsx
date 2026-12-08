
import type { Metadata } from "next";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import HafezIntro from "@/components/fortune/hafez/HafezIntro";
import HafezHowTo from "@/components/fortune/hafez/HafezHowTo";
import HafezFortune from "@/components/fortune/hafez/HafezFortune";
import HafezGuide, { HAFEZ_FAQ } from "@/components/fortune/hafez/HafezGuide";
import PageLinks from "@/components/shared/PageLinks";
import { hafezNastaliq } from "@/lib/fonts";

const TITLE = "فال حافظ آنلاین با معنی و تعبیر کامل | نیلوا‌مون";

const DESCRIPTION =
  "فال حافظ آنلاین رایگان در نیلوا‌مون؛ نیت کن، غزلی کامل از دیوان خواجه حافظ شیرازی بخوان و معنی ساده و تفسیر فال حافظ را ببین.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/fal/hafez",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    images: [
      {
        url: "/images/experiences/hafez.jpg",
        alt: "فال حافظ آنلاین با معنی و تفسیر کامل غزل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/experiences/hafez.jpg"],
  },
};

const RELATED_LINKS = [
  {
    title: "فال تاروت",
    description: "کارت‌ها را انتخاب کن و تعبیر آن‌ها را بخوان.",
    href: "/fal/tarot",
  },
  {
    title: "فال قهوه",
    description: "با نمادهای ته فنجان قهوه‌ات آشنا شو.",
    href: "/fal/coffee",
  },
  {
    title: "فال روزانه",
    description: "فالی مخصوص تو برای شروع یک روز تازه.",
    href: "/fal/daily",
  },
  {
    title: "فال عشق",
    description: "پرسش‌های عاطفی‌ات را از زاویهٔ نمادها ببین.",
    href: "/fal/love",
  },
  {
    title: "استخاره با قرآن",
    description: "آیه‌ای بخوان و دربارهٔ انتخابت تأمل کن.",
    href: "/fal/istikhara",
  },
  {
    title: "تعبیر خواب",
    description: "خوابت را با هوش مصنوعی یا در کتابخانهٔ تعبیر خواب بررسی کن.",
    href: "/tabir-khab",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HAFEZ_FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HafezPage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        {
          label: "فال‌ها",
          href: "/fal",
        },
        {
          label: "فال حافظ",
        },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

<div className={`${hafezNastaliq.variable} flex flex-col gap-14 sm:gap-16`}>  <HafezIntro />

<HafezFortune fontClassName={hafezNastaliq.className} />

<HafezHowTo />

<HafezGuide />

        <PageLinks
          title="فال‌های دیگر در نیلوا‌مون"
          description="تجربهٔ انواع فال آنلاین همراه با معنی و تفسیر؛ هر کدام را که دوست داری انتخاب کن."
          items={RELATED_LINKS}
        />
      </div>
    </FortunePageShell>
  );
}
