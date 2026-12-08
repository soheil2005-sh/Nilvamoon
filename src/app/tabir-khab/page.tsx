import type { Metadata } from "next";

import DreamInput from "@/components/dream/DreamInput";
import DreamIntro from "@/components/dream/DreamIntro";
import DreamPaths from "@/components/dream/DreamPaths";
import JsonLd from "@/components/sections/JsonLd";
import { SectionTrail } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "تعبیر خواب با هوش مصنوعی فارسی",
  description:
    "خوابت را بنویس و تعبیر نمادین آن را با هوش مصنوعی نیلوا‌مون بخوان؛ نمادهای اصلی خواب، معنای احتمالی و یک توصیه آرامش‌بخش.",
  alternates: {
    canonical: "/tabir-khab",
  },
};

export default function DreamPage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "فال‌ها", href: "/fal" },
        { label: "تعبیر خواب" },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: "تعبیر خواب با هوش مصنوعی فارسی",
          description:
            "خوابت را بنویس و تعبیر نمادین آن را با هوش مصنوعی نیلوا‌مون بخوان؛ نمادهای اصلی خواب، معنای احتمالی و یک توصیه آرامش‌بخش.",
          path: "/tabir-khab",
        })}
      />

      <div className="pb-12 nv-page nv-page--dream">
        <DreamIntro />

        <DreamPaths />

        <section id="dream-ai" className="nv-dream-ai" aria-labelledby="dream-ai-title">
          <header className="nv-dream-ai__head">
            <p className="nv-dream-ai__eyebrow">مسیر هوش مصنوعی</p>
            <h2 id="dream-ai-title" className="nv-dream-ai__title">
              خوابت را برای تعبیر بنویس
            </h2>
            <p className="nv-dream-ai__lead">
              هرچه از خوابت یادت مانده بنویس؛ مکان، آدم‌ها، احساس و اتفاق
              اصلی. نیلوا نمادها را جدا می‌کند و با لحنی ملایم برداشت نمادین
              هر کدام را می‌گوید.
            </p>
          </header>

          <DreamInput />
        </section>

        <section className="mx-auto mt-20 max-w-3xl">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            تعبیر خواب با هوش مصنوعی چگونه کار می‌کند؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            خوابت را به فارسی و تا حداکثر ۵۰۰ حرف می‌نویسی. نیلوا نمادهای اصلی
            خواب را جدا می‌کند، یک معنای احتمالی برایشان می‌نویسد و در پایان یک
            توصیه‌ی آرامش‌بخش اضافه می‌کند. لحن پاسخ گرم و ملایم است و پیش‌بینی
            قطعی نمی‌دهد.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            اگر خوابت را کامل به یاد نداری، همان چیزهایی را بنویس که مانده‌اند:
            مکان، آدم‌ها، احساس و اتفاق اصلی. همین جزئیات برای خواندن نمادها
            کافی است.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            چند نکته درباره‌ی تعبیر خواب
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            تعبیر خواب جنبه‌ی سرگرمی و الهام دارد و جای مشورت پزشکی یا روان‌شناختی
            را نمی‌گیرد. اگر خواب‌های ناراحت‌کننده و تکرارشونده می‌بینی، صحبت با
            یک متخصص می‌تواند بیشتر کمک کند. تعبیرهای این بخش بر پایه‌ی نمادها
            نوشته می‌شوند و حکم قطعی نیستند.
          </p>
        </section>

        <SectionTrail
          title="ادامه‌ی مسیر"
          items={[
            {
              label: "کتابخانه",
              title: "کتابخانه‌ی تعبیر خواب",
              description: "نمادها را بر اساس حروف الفبا یا موضوع پیدا کن.",
              href: "/tabir-khab/library",
            },
            {
              label: "هوش مصنوعی",
              title: "هوش مصنوعی نیلوا‌مون",
              description: "قابلیت‌های هوش مصنوعی و مسیرهای در دسترس.",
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

        <FortuneRelatedLinks current="/tabir-khab" />
      </div>
    </FortunePageShell>
  );
}
