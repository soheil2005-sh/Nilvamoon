import type { Metadata } from "next";

import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";
import LoveReading from "@/components/fortune/love/LoveReading";

export const metadata: Metadata = {
  title: "فال عشق با حساب ابجد اسم‌ها",
  description:
    "فال عشق نیلوا‌مون را با اسم دو نفر بگیر؛ هماهنگی کلی، عشق و عاطفه، تفاهم، شانس ازدواج و شور رابطه بر پایه‌ی حساب ابجد اسم‌ها محاسبه می‌شود.",
  alternates: {
    canonical: "/fal/love",
  },
};

export default function LovePage() {
  return (
    <FortunePageShell
      breadcrumbs={[{ label: "فال‌ها", href: "/fal" }, { label: "فال عشق" }]}
    >
      <div className="fe fe-page pb-12" data-variant="love">
        <FortunePageIntro
          image="/images/experiences/love.jpg"
          imageAlt="فال عشق با حساب ابجد اسم‌ها"
          nameplate="فال عشق"
          subtitle="حساب ابجد اسم‌ها"
          primaryHref="#love-fortune"
          primaryLabel="شروع فال عشق"
          eyebrow="فال عشق در نیلوا‌مون"
          title="اسم‌هایتان چقدر با هم هماهنگ‌اند؟"
          description="اسم کوچک خودت و کسی که در ذهنت داری را بنویس. فال عشق نیلوا‌مون بر پایه‌ی حساب ابجد اسم‌ها، هماهنگی کلی و چهار بخش عاطفی، تفاهم، ازدواج و شور رابطه را نشان می‌دهد."
        />

        <LoveReading />

        <FortuneNotes label="راهنمای فال عشق">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            فال عشق با اسم چگونه حساب می‌شود؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در این روش، هر حرف اسم با ارزش ابجد خودش (از ۱ برای الف تا ۱۰۰۰ برای
            غ) جمع می‌شود و از مجموع دو اسم، درصدهای هماهنگی به دست می‌آید.
            نتیجه برای هر زوج اسم ثابت است؛ یعنی اگر دوباره همین دو اسم را وارد
            کنی، همان درصدها را می‌بینی.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            خروجی فال چهار بخش دارد: عشق و عاطفه، تفاهم، شانس ازدواج و شور و
            هیجان. کنار هر بخش یک نوار درصد و یک توضیح کوتاه نمایش داده می‌شود
            تا بدانی آن عدد در عمل چه معنایی دارد.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            فال عشق برای دو نفر با جنسیت متفاوت (خانم و آقا) طراحی شده است و اسم
            یکسان یا تقریباً یکسان برای دو نفر پذیرفته نمی‌شود.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            نتیجه را چگونه بخوانیم؟
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            درصدها را به‌عنوان حکم قطعی نبین. هر بخش نشان می‌دهد کدام جنبه از
            رابطه نیاز به توجه بیشتری دارد؛ مثلاً تفاهم پایین یعنی گفتگو و
            شناخت بیشتر می‌تواند کمک کند. تصمیم واقعی درباره‌ی رابطه همیشه با
            خود دو نفر است.
          </p>

          <p className="mt-6 text-xs leading-7" style={{ color: "var(--muted)" }}>
            این فال بر اساس حساب ابجد اسم‌هاست و جنبه‌ی سرگرمی دارد.
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/love" />
      </div>
    </FortunePageShell>
  );
}
