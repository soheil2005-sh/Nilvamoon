
import type { Metadata } from "next";
import Link from "next/link";

import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import TarotSpread from "@/components/fortune/tarot/TarotSpread";

export const metadata: Metadata = {
  title: "فال تاروت آنلاین با معنی ۷۸ کارت",
  description:
    "فال تاروت آنلاین نیلوا‌مون با مجموعه کامل ۷۸ کارت تاروت؛ چیدمان تک‌کارتی، سه‌کارتی و هفت‌کارتی را انتخاب کن و معنی کارت‌ها را بخوان.",
  alternates: {
    canonical: "/fal/tarot",
  },
  openGraph: {
    title: "فال تاروت آنلاین با معنی کارت‌ها | نیلوا‌مون",
    description:
      "از میان ۷۸ کارت تاروت، چیدمان موردنظرت را انتخاب کن و تعبیر کارت‌ها را در نیلوا‌مون بخوان.",
    type: "website",
  },
};

export default function TarotPage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "فال‌ها", href: "/fal" },
        { label: "فال تاروت" },
      ]}
    >
      <div className="fe fe-page pb-12" data-variant="tarot">
        <FortunePageIntro
          image="/images/experiences/tarot.jpg"
          imageAlt="فال تاروت آنلاین با کارت‌های تاروت و فضایی آرام"
          nameplate="فال تاروت"
          subtitle="هفتاد و هشت کارت · سه چیدمان"
          primaryHref="#tarot-fortune"
          primaryLabel="شروع چیدن کارت‌ها"
          eyebrow="فال تاروت آنلاین در نیلوا‌مون"
          title="کارت‌ها چه پیامی برای نیت تو دارن؟"
          description="چند لحظه به موضوعی که ذهنت رو مشغول کرده فکر کن. از میان ۷۸ کارت تاروت، نوع چیدمانت رو انتخاب کن و کارت‌ها رو بخون. هر کارت می‌تونه زاویه‌ای تازه برای نگاه کردن به شرایطت نشون بده."
        />

        <TarotSpread />

        <FortuneNotes label="راهنمای فال تاروت">
          <h2
            className="text-xl font-bold sm:text-2xl"
            style={{ color: "var(--foreground)" }}
          >
            فال تاروت آنلاین چیست؟
          </h2>

          <p
            className="mt-5 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            تاروت مجموعه‌ای از ۷۸ کارت نمادینه که از دو بخش آرکانای اصلی و
            آرکانای فرعی تشکیل شده. هر کارت مفهوم و نماد خاص خودش رو داره و
            در کنار جایگاهی که در چیدمان قرار می‌گیره، می‌تونه برداشتی
            متفاوت از یک موضوع ارائه بده.
          </p>

          <h2
            className="mt-10 text-xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            تفاوت چیدمان‌های تاروت
          </h2>

          <div className="mt-5 space-y-5">
            <div>
              <h3
                className="font-bold"
                style={{ color: "var(--foreground)" }}
              >
                فال تک‌کارتی
              </h3>
              <p
                className="mt-2 text-sm leading-8"
                style={{ color: "var(--muted)" }}
              >
                یک کارت انتخاب می‌شه و پیام نمادین اون برای نیتت نمایش داده
                می‌شه.
              </p>
            </div>

            <div>
              <h3
                className="font-bold"
                style={{ color: "var(--foreground)" }}
              >
                فال سه‌کارتی
              </h3>
              <p
                className="mt-2 text-sm leading-8"
                style={{ color: "var(--muted)" }}
              >
                سه کارت در جایگاه گذشته، حال و آینده قرار می‌گیرن تا
                ارتباط این سه بخش با موضوع موردنظرت رو بررسی کنی.
              </p>
            </div>

            <div>
              <h3
                className="font-bold"
                style={{ color: "var(--foreground)" }}
              >
                فال هفت‌کارتی
              </h3>
              <p
                className="mt-2 text-sm leading-8"
                style={{ color: "var(--muted)" }}
              >
                این چیدمان موضوع رو از هفت زاویه بررسی می‌کنه: وضعیت فعلی،
                چالش، گذشته، آینده نزدیک، امید و ترس، توصیه و نتیجه نهایی.
              </p>
            </div>
          </div>

          <h2
            className="mt-10 text-xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            کارت وارونه در تاروت چه مفهومی دارد؟
          </h2>

          <p
            className="mt-5 text-sm leading-9 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            در این روش، بعضی کارت‌ها ممکنه به‌صورت وارونه ظاهر بشن. مطابق
            تعبیر استفاده‌شده در نیلوا‌مون، وارونه بودن کارت می‌تونه به
            انرژی درونی‌تر، آشکار شدن دیرتر یک موضوع یا نیاز به توجه و
            بررسی بیشتر اشاره داشته باشه.
          </p>

          <div
            className="mt-12 rounded-3xl border p-6 text-center sm:p-8"
            style={{
              background: "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              boxShadow: "var(--glass-shadow)",
            }}
          >
            <h2
              className="text-lg font-bold"
              style={{ color: "var(--foreground)" }}
            >
              دوست داری فال دیگری رو امتحان کنی؟
            </h2>

            <p
              className="mt-3 text-sm leading-8"
              style={{ color: "var(--muted)" }}
            >
              در مجموعه فال‌های نیلوا‌مون، تجربه‌های دیگه‌ای هم منتظرته.
            </p>

            <Link
              href="/fal"
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(135deg, var(--plum), var(--violet))",
              }}
            >
              دیدن همه فال‌ها
            </Link>
          </div>
        </FortuneNotes>
      </div>
    </FortunePageShell>
  );
}
