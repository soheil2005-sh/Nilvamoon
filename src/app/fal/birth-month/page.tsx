import type { Metadata } from "next";

import BirthMonthReading from "@/components/fortune/birth-month/BirthMonthReading";
import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";

export const metadata: Metadata = {
  title: "فال ماه تولد؛ ویژگی‌ها و فال روزانه ۱۲ ماه",
  description:
    "ماه تولد شمسی‌ات را انتخاب کن و ویژگی‌های شخصیتی، عنصر، سیاره، سنگ و فال روزانه‌ی همان ماه را ببین. فال ماه تولد نیلوا‌مون برای هر ۱۲ ماه سال.",
  alternates: {
    canonical: "/fal/birth-month",
  },
};

export default function BirthMonthPage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "فال‌ها", href: "/fal" },
        { label: "فال ماه تولد" },
      ]}
    >
      <div className="fe fe-page pb-12" data-variant="birth">
        <FortunePageIntro
          image="/images/experiences/birth.jpg"
          imageAlt="فال ماه تولد با نمادهای ستاره‌ها و سیارات"
          nameplate="فال ماه تولد"
          subtitle="دوازده ماه، دوازده مسیر"
          primaryHref="#birth-fortune"
          primaryLabel="انتخاب ماه تولد"
          eyebrow="فال ماه تولد در نیلوا‌مون"
          title="ماه تولدت چه ویژگی‌هایی برایت دارد؟"
          description="هر ماه سال ویژگی‌های خودش را دارد. ماه تولد شمسی‌ات را انتخاب کن تا توصیف شخصیت، عنصر، سیاره، سنگ و مسیر رشد آن ماه را ببینی و فال امروز همان ماه را بخوانی."
        />

        <BirthMonthReading />

        <FortuneNotes label="راهنمای فال ماه تولد">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            فال ماه تولد شامل چه چیزهایی است؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            برای هر یک از دوازده ماه سال شمسی، یک توصیف کامل وجود دارد: عنصر،
            سیاره‌ی همراه، سنگ، رنگ و عدد ماه، به‌همراه توضیحی درباره‌ی ویژگی‌های
            شخصیتی، نقاط قوت و مسیر رشد. این بخش برای همه‌ی ماه‌ها از فروردین
            تا اسفند کامل است.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            جدا از ویژگی‌ها، هر ماه فال روزانه‌ی مخصوص خودش را دارد: پیام کلی،
            عشق، کار، مالی، حال و روز، رنگ شانس، عدد شانس، حرف شانس، ساعت طلایی
            و یک توصیه. مانند فال روزانه‌ی سایت، این فال هم بر اساس تاریخ تهران
            انتخاب می‌شود و تا پایان روز ثابت می‌ماند.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            ماه تولد شمسی یا میلادی؟
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            این بخش بر پایه‌ی ماه‌های شمسی (فروردین تا اسفند) نوشته شده است؛
            همان ماهی که در شناسنامه یا تقویم ایرانی می‌بینی. اگر تاریخ تولدت
            را میلادی می‌دانی، اول آن را به تاریخ شمسی تبدیل کن و بعد ماه را
            انتخاب کن.
          </p>

          <p className="mt-6 text-xs leading-7" style={{ color: "var(--muted)" }}>
            این توصیف‌ها جنبه‌ی نمادین و سرگرمی دارند و جای مشورت تخصصی را
            نمی‌گیرند.
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/birth-month" />
      </div>
    </FortunePageShell>
  );
}
