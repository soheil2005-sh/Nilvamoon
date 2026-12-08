import FortuneIntro from "@/components/fortune/shared/FortuneIntro";

export default function DreamIntro() {
  return (
    <div className="mb-10">
      <FortuneIntro
        eyebrow="تعبیر خواب با هوش مصنوعی نیلوا‌مون"
        title="خوابت را بنویس تا نمادهایش را با هم بخوانیم"
        description="خواب‌ها زبان نمادها هستند. خوابت را هرطور که یادت مانده بنویس؛ نیلوا نمادهای اصلی خواب را با نگاهی ملایم و نمادین برایت می‌خواند و یک توصیه‌ی آرامش‌بخش می‌دهد."
      />

      <p
        className="mx-auto max-w-xl text-center text-xs leading-7"
        style={{ color: "var(--muted)" }}
      >
        تعبیر خواب جنبه‌ی سرگرمی و الهام دارد و جای مشورت تخصصی را نمی‌گیرد.
      </p>
    </div>
  );
}
