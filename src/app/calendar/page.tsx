import type { Metadata } from "next";
import Link from "next/link";

import CalendarExperience from "@/components/calendar/CalendarExperience";
import DateConverter from "@/components/calendar/DateConverter";
import JsonLd from "@/components/sections/JsonLd";
import SectionHero from "@/components/sections/SectionHero";
import { SectionHeading, SectionNote } from "@/components/sections/SectionParts";
import PageLinks from "@/components/shared/PageLinks";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "تقویم شمسی، قمری و میلادی با تبدیل تاریخ";
const DESCRIPTION =
  "تقویم آنلاین نیلوا‌مون با تاریخ امروز در سه تقویم شمسی، قمری و میلادی؛ مرور ماه‌ها، دیدن تاریخ هر روز و ابزار تبدیل تاریخ شمسی به میلادی و قمری.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/calendar" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/calendar",
    locale: "fa_IR",
    type: "website",
  },
};

const crumbs = [
  { name: "خانه", path: "/" },
  { name: "تقویم", path: "/calendar" },
];

export default function CalendarPage() {
  return (
    <FortunePageShell breadcrumbs={[{ label: "تقویم" }]}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/calendar",
          type: "WebApplication",
        })}
      />

      <div className="nv-page nv-page--calendar">
        <SectionHero
          tone="calendar"
          eyebrow="تقویم نیلوا‌مون"
          title="سه تقویم، یک نگاه روشن به امروز"
          lead="تاریخ امروز را در تقویم شمسی، قمری و میلادی ببین، ماه‌ها را ورق بزن و هر روز را با معادل‌هایش بخوان. زیر تقویم، ابزار تبدیل تاریخ آماده است."
          meta={["شمسی و رسمی ایران", "قمری بر پایه‌ی ام‌القری", "میلادی"]}
          actions={[
            { label: "تبدیل تاریخ", href: "#date-converter", primary: true },
            { label: "راهنمای تقویم‌ها", href: "/calendar/tabdil-tarikh" },
          ]}
        />

        <CalendarExperience />
        <div id="date-converter" className="nv-anchor" />
        <DateConverter />

        <section className="nv-prose">
          <SectionHeading
            eyebrow="راهنمای کوتاه"
            title="تقویم شمسی، قمری و میلادی چگونه کنار هم می‌آیند؟"
            lead="سه گاه‌شماری، سه ریتم متفاوت از شمردن روزها هستند. یک روزِ مشخص می‌تواند در هر سه، تاریخ متفاوتی داشته باشد."
          />

          <h3>تقویم شمسی؛ تقویم رسمی ایران</h3>
          <p>
            تقویم هجری شمسی (جلالی) مبنای رسمی تاریخ در ایران است. سال آن با
            اعتدال بهاری و نوروز آغاز می‌شود، شش ماه اول ۳۱ روز، پنج ماه بعد
            ۳۰ روز و ماه اسفند در سال‌های کبیسه ۳۰ روز دارد. به همین دلیل
            طول سال شمسی یا ۳۶۵ یا ۳۶۶ روز است.
          </p>

          <h3>تقویم هجری قمری؛ ماه‌های ماه‌محور</h3>
          <p>
            سال قمری حدود ۳۵۴ روز است و هر ماه با مشاهده‌ی هلال آغاز می‌شود.
            چون طول سال قمری از سال شمسی کوتاه‌تر است، تاریخ قمری هر مناسبت
            نسبت به تقویم شمسی هر سال حدود یازده روز جلو می‌افتد.
          </p>

          <SectionNote title="قرارداد محاسبه‌ی تاریخ قمری">
            <p>
              تاریخ قمری این صفحه بر پایه‌ی تقویم <strong>ام‌القری</strong>{" "}
              محاسبه می‌شود؛ همان قراردادی که در بسیاری از تقویم‌های رسمی
              کشورهای منطقه به کار می‌رود. در برخی مناطق، آغاز ماه بر اساس
              رویت هلال اعلام می‌شود و ممکن است یک روز با این محاسبه اختلاف
              داشته باشد. این اختلاف طبیعی است و به معنی اشتباه بودن تبدیل
              نیست.
            </p>
          </SectionNote>

          <h3>تبدیل تاریخ شمسی به میلادی</h3>
          <p>
            برای تبدیل تاریخ شمسی به میلادی، سال شمسی را در ابزار بالا وارد کن،
            ماه و روز را انتخاب کن و نتیجه را در هر سه تقویم ببین. همین ابزار
            برعکس هم کار می‌کند: تاریخ میلادی یا قمری را وارد می‌کنی و معادل
            شمسی‌اش را می‌گیری. اگر دنبال توضیح کامل‌تر و مثال‌های بیشتر
            هستی،{" "}
            <Link href="/calendar/tabdil-tarikh">
              راهنمای تبدیل تاریخ
            </Link>{" "}
            را بخوان.
          </p>

          <h3>این تقویم برای چه کاری مناسب است؟</h3>
          <p>
            برای پیدا کردن تاریخ امروز، دیدن معادل میلادی و قمری یک روز،
            برنامه‌ریزی مناسبت‌ها و تبدیل تاریخ تولد یا قرارهای مهم. اگر
            می‌خواهی همین امروز یک تجربه‌ی نمادین هم داشته باشی،{" "}
            <Link href="/fal/daily">فال روزانه</Link> و{" "}
            <Link href="/fal/birth-month">فال ماه تولد</Link> در دسترس‌اند.
          </p>
        </section>

        <PageLinks
          title="از تقویم به تجربه‌های دیگر"
          description="تقویم نقطه‌ی شروع است؛ این بخش‌ها هم می‌توانند برای امروزت الهام‌بخش باشند."
          items={[
            {
              title: "فال روزانه",
              description: "پیامی برای امروزت بخوان.",
              href: "/fal/daily",
            },
            {
              title: "فال ماه تولد",
              description: "با نمادها و ویژگی‌های ماه تولدت آشنا شو.",
              href: "/fal/birth-month",
            },
            {
              title: "تعبیر خواب",
              description: "خوابت را بنویس و برداشت نمادینش را ببین.",
              href: "/tabir-khab",
            },
            {
              title: "همه‌ی فال‌ها",
              description: "فهرست کامل فال‌های نیلوا‌مون.",
              href: "/fal",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
