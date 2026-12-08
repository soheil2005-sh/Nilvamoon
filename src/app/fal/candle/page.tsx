import type { Metadata } from "next";

import CandleReading from "@/components/fortune/candle/CandleReading";
import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";
import { candleSymbols } from "@/data/fortunes/candle";

export const metadata: Metadata = {
  title: "فال شمع آنلاین با معنی نشانه‌های شعله",
  description:
    "فال شمع آنلاین نیلوا‌مون با ۲۴ کارت نشانه‌ی شعله و موم؛ نیت کن، چیدمان تک‌کارتی، سه‌کارتی یا هفت‌کارتی را انتخاب کن و معنی نشانه‌ها را بخوان.",
  alternates: {
    canonical: "/fal/candle",
  },
};

export default function CandlePage() {
  return (
    <FortunePageShell
      breadcrumbs={[{ label: "فال‌ها", href: "/fal" }, { label: "فال شمع" }]}
    >
      <div className="fe fe-page pb-12" data-variant="candle">
        <FortunePageIntro
          image="/images/experiences/candle.jpg"
          imageAlt="شمع روشن و شعلهٔ آرام برای فال شمع"
          nameplate="فال شمع"
          subtitle="شعله، دود و موم"
          primaryHref="#candle-fortune"
          primaryLabel="نیت می‌کنم"
          eyebrow="فال شمع در نیلوا‌مون"
          title="شعله‌ی شمع چه نشانه‌ای برای نیت تو دارد؟"
          description="در فال شمع، حالت شعله، دود و موم خوانده می‌شود. نیتت را در ذهن مرور کن و از میان نشانه‌های شمع، چند نشانه برایت انتخاب می‌شود تا با نگاهی نمادین به موضوعت نزدیک‌تر شوی."
        />

        <CandleReading />

        <FortuneNotes label="راهنمای فال شمع">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            فال شمع چگونه خوانده می‌شود؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در فال شمع، بلندی و لرزش شعله، راست یا پیچان بودن دود، چکیدن موم و
            رنگ شعله بررسی می‌شود. هر نشانه در مجموعه‌ی نیلوا‌مون معنی مشخصی
            دارد و در کنار نشانه‌های دیگر، برداشتی از شرایط فعلی و مسیر پیش‌رو
            به دست می‌دهد.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            چیدمان تک‌کارتی یک پیام کوتاه می‌دهد؛ چیدمان سه‌کارتی گذشته، حال و
            آینده را کنار هم می‌گذارد و چیدمان هفت‌کارتی موضوع را از هفت زاویه
            بررسی می‌کند. در پایان، یک توصیه و بازه‌ی زمانی نمادین هم اضافه
            می‌شود.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            نشانه‌های فال شمع
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            مجموعه شامل {candleSymbols.length} نشانه است:{" "}
            {candleSymbols.map((symbol) => symbol.name).join("، ")}. هر نشانه
            معنی خودش را دارد و در کنار هم، تصویری کامل‌تر می‌سازند.
          </p>

          <p className="mt-6 text-xs leading-7" style={{ color: "var(--muted)" }}>
            این فال برداشتی نمادین است و جای تصمیم‌گیری واقعی یا مشورت تخصصی را
            نمی‌گیرد.
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/candle" />
      </div>
    </FortunePageShell>
  );
}
