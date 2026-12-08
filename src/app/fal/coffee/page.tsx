import type { Metadata } from "next";

import CoffeeReading from "@/components/fortune/coffee/CoffeeReading";
import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";
import { coffeeSymbols } from "@/data/fortunes/coffee";

export const metadata: Metadata = {
  title: "فال قهوه آنلاین با معنی نمادهای فنجان",
  description:
    "فال قهوه آنلاین نیلوا‌مون با ۲۴ کارت نمادین فنجان؛ تک‌کارتی، سه‌کارتی یا هفت‌کارتی فال بگیر و معنی نمادها، تعبیر ترکیبی، توصیه و زمان را ببین.",
  alternates: {
    canonical: "/fal/coffee",
  },
};

export default function CoffeePage() {
  return (
    <FortunePageShell
      breadcrumbs={[{ label: "فال‌ها", href: "/fal" }, { label: "فال قهوه" }]}
    >
      <div className="fe fe-page pb-12" data-variant="coffee">
        <FortunePageIntro
          image="/images/experiences/coffee.jpg"
          imageAlt="فنجان قهوه و نمادهای فال قهوه"
          nameplate="فال قهوه"
          subtitle="نمادهای ته فنجان"
          primaryHref="#coffee-fortune"
          primaryLabel="نیت می‌کنم"
          eyebrow="فال قهوه در نیلوا‌مون"
          title="نقش‌های فنجان قهوه‌ات چه می‌گویند؟"
          description="نیتت را در دل مرور کن و نوع چیدمان را انتخاب کن. از میان نمادهای فنجان قهوه، چند نشانه برایت انتخاب می‌شود و کنار هم تصویری از حال و هوای نیتت می‌سازند."
        />

        <CoffeeReading />

        <FortuneNotes label="راهنمای فال قهوه">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            فال قهوه آنلاین چگونه خوانده می‌شود؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در فال قهوه، نقش‌های باقی‌مانده در فنجان خوانده می‌شوند. نیلوا‌مون
            همین نگاه نمادین را به شکل آنلاین بازسازی کرده است: به‌جای فنجان
            واقعی، مجموعه‌ای از نمادهای شناخته‌شده در اختیار توست و می‌توانی
            یک، سه یا هفت نماد را برای نیتت انتخاب کنی.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در چیدمان سه‌کارتی، نمادها در جایگاه گذشته، حال و آینده می‌نشینند و
            در چیدمان هفت‌کارتی، موضوع از هفت زاویه بررسی می‌شود. در پایان هر
            فال، یک توصیه و یک بازه‌ی زمانی نمادین هم نمایش داده می‌شود.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            نمادهای فال قهوه
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            مجموعه‌ی نیلوا‌مون شامل این نمادهاست:{" "}
            {coffeeSymbols.map((symbol) => symbol.name).join("، ")}.
          </p>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            هر نماد یک معنی مشخص دارد؛ برای نمونه «{coffeeSymbols[3].name}»:{" "}
            {coffeeSymbols[3].meaning} و «{coffeeSymbols[9].name}»:{" "}
            {coffeeSymbols[9].meaning}
          </p>

          <p className="mt-6 text-xs leading-7" style={{ color: "var(--muted)" }}>
            این فال برداشتی نمادین است و جای تصمیم‌گیری واقعی یا مشورت تخصصی را
            نمی‌گیرد.
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/coffee" />
      </div>
    </FortunePageShell>
  );
}
