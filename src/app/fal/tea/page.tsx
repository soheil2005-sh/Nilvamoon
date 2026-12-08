import type { Metadata } from "next";

import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";
import TeaReading from "@/components/fortune/tea/TeaReading";
import { teaSymbols } from "@/data/fortunes/tea";

export const metadata: Metadata = {
  title: "فال چای آنلاین با معنی نقش‌های فنجان",
  description:
    "فال چای آنلاین نیلوا‌مون با ۲۴ کارت نشانه‌ی فنجان چای؛ نیت کن، تک‌کارتی، سه‌کارتی یا هفت‌کارتی فال بگیر و معنی نقش‌ها، تعبیر ترکیبی، توصیه و زمان را ببین.",
  alternates: {
    canonical: "/fal/tea",
  },
};

export default function TeaPage() {
  return (
    <FortunePageShell
      breadcrumbs={[{ label: "فال‌ها", href: "/fal" }, { label: "فال چای" }]}
    >
      <div className="fe fe-page pb-12" data-variant="tea">
        <FortunePageIntro
          image="/images/experiences/tea.jpg"
          imageAlt="فنجان چای و برگ‌های چای برای فال چای"
          nameplate="فال چای"
          subtitle="نقش برگ‌ها در فنجان"
          primaryHref="#tea-fortune"
          primaryLabel="نیت می‌کنم"
          eyebrow="فال چای در نیلوا‌مون"
          title="نقش‌های فنجان چای چه پیامی دارند؟"
          description="فال چای از نقش‌های به‌جامانده در فنجان الهام می‌گیرد. نیتت را مرور کن و از میان نشانه‌های چای، چند نشانه برایت انتخاب می‌شود تا با نگاهی نمادین به موضوعت نگاه کنی."
        />

        <TeaReading />

        <FortuneNotes label="راهنمای فال چای">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            فال چای چگونه خوانده می‌شود؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در فال چای، برگ‌های باقی‌مانده و شکل‌هایی که در فنجان می‌سازند خوانده
            می‌شوند. نیلوا‌مون مجموعه‌ای از این شکل‌ها را گرد آورده است:             دایره،
            ستاره، خط صاف، پل، درخت، کلید، قایق، پرنده، قلب و چند نشانه‌ی دیگر.
            هر نشانه یک کارت مستقل با تصویر خودش دارد و انتخاب کارت‌ها به عهده‌ی
            خودت است.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در چیدمان سه‌کارتی، نشانه‌ها در جایگاه گذشته، حال و آینده قرار
            می‌گیرند و در چیدمان هفت‌کارتی، هفت زاویه‌ی مختلف موضوع بررسی می‌شود.
            هر فال با یک توصیه و یک بازه‌ی زمانی نمادین کامل می‌شود.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            نشانه‌های فال چای
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            مجموعه شامل {teaSymbols.length} نشانه است:{" "}
            {teaSymbols.map((symbol) => symbol.name).join("، ")}.
          </p>

          <p className="mt-6 text-xs leading-7" style={{ color: "var(--muted)" }}>
            این فال برداشتی نمادین است و جای تصمیم‌گیری واقعی یا مشورت تخصصی را
            نمی‌گیرد.
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/tea" />
      </div>
    </FortunePageShell>
  );
}
