import type { Metadata } from "next";

import DailyReading from "@/components/fortune/daily/DailyReading";
import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";

export const metadata: Metadata = {
  title: "فال روزانه با رنگ، عدد و ساعت شانس",
  description:
    "فال روزانه نیلوا‌مون را بخوان؛ پیام امروز، عشق، کار، مالی، توصیه، رنگ شانس، عدد شانس و ساعت طلایی. فال هر بازدیدکننده تا پایان شبانه‌روز ثابت می‌ماند.",
  alternates: {
    canonical: "/fal/daily",
  },
};

export default function DailyPage() {
  return (
    <FortunePageShell
      breadcrumbs={[{ label: "فال‌ها", href: "/fal" }, { label: "فال روزانه" }]}
    >
      <div className="fe fe-page pb-12" data-variant="daily">
        <FortunePageIntro
          image="/images/experiences/daily.jpg"
          imageAlt="فال روزانه با پیام امروز و رنگ و عدد شانس"
          nameplate="فال روزانه"
          subtitle="پیام امروز، ثابت تا پایان شب"
          eyebrow="فال روزانه در نیلوا‌مون"
          title="پیام امروزت را بخوان"
          description="هر روز یک پیام تازه برایت آماده می‌شود: نگاهی کلی به امروز، حالت عاطفی، مسیر کار، وضعیت مالی و یک توصیه‌ی کوتاه. رنگ شانس، عدد شانس و ساعت طلایی هم کنارش می‌آید."
        />

        <DailyReading />

        <FortuneNotes label="راهنمای فال روزانه">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            فال روزانه شامل چه بخش‌هایی است؟
          </h2>

          <p className="mt-5 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            فال روزانه‌ی نیلوا‌مون پنج بخش دارد. پیام کلی به حال و هوای امروز
            می‌پردازد؛ بخش عشق به روابط و احساسات نگاه می‌کند؛ بخش کار به
            همکاری، تمرکز و فرصت‌ها اشاره دارد؛ بخش مالی درباره‌ی درآمد و خرج
            راهنمایی می‌دهد و بخش حال و روز به آرامش و انرژی روز توجه می‌کند.
          </p>

          <p className="mt-4 text-sm leading-9 sm:text-base" style={{ color: "var(--muted)" }}>
            در ادامه، رنگ شانس و عدد شانس امروز و یک ساعت طلایی نمایش داده
            می‌شود. این نشانه‌ها جنبه‌ی نمادین دارند و می‌توانند بهانه‌ای برای
            نگاه کردن دوباره به روزت باشند.
          </p>

          <h2 className="mt-10 text-xl font-bold" style={{ color: "var(--foreground)" }}>
            چرا فال روزانه در طول روز ثابت است؟
          </h2>

          <p className="mt-4 text-sm leading-9" style={{ color: "var(--muted)" }}>
            فال امروز برای هر بازدیدکننده جداگانه انتخاب می‌شود: یک شناسهٔ
            ناشناس که فقط در مرورگر خودت ذخیره می‌شود، با تاریخ امروز تهران
            ترکیب می‌شود و پیام مخصوص تو را می‌سازد. به همین دلیل از اول صبح تا
            پایان شبانه‌روز همان پیام را می‌بینی و فردا یک فال تازه آماده
            می‌شود. هیچ نام یا اطلاعات شخصی‌ای لازم نیست و چیزی به سرور فرستاده
            نمی‌شود.
          </p>

          <p className="mt-6 text-xs leading-7" style={{ color: "var(--muted)" }}>
            این فال برای سرگرمی و تأمل است و جای مشورت تخصصی را نمی‌گیرد.
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/daily" />
      </div>
    </FortunePageShell>
  );
}
