import type { Metadata } from "next";
import Link from "next/link";

import FortuneIntro from "@/components/fortune/shared/FortuneIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import PageLinks from "@/components/shared/PageLinks";

export const metadata: Metadata = {
  title: "مجله نیلوا‌مون",
  description:
    "مجله نیلوا‌مون؛ موضوع‌هایی از روان‌شناسی و خودشناسی تا تعبیر خواب، نمادها، رابطه‌ها، سبک زندگی و آشپزی.",
  alternates: {
    canonical: "/magazine",
  },
};

const TOPICS = [
  {
    title: "روان‌شناسی و خودشناسی",
    tag: "ذهن و احساس",
    description:
      "از شناخت احساسات و عزت‌نفس تا عادت‌ها و رشد فردی؛ موضوع‌هایی برای شناخت بهتر خود.",
    href: "/psychology",
  },
  {
    title: "تعبیر خواب و نمادها",
    tag: "دنیای خواب",
    description:
      "از نمادهای رایج خواب تا بررسی تصویرهای تکرارشونده و آشنایی با نمادها.",
    href: "/tabir-khab",
  },
  {
    title: "رابطه‌ها و هوش هیجانی",
    tag: "دنیای رابطه‌ها",
    description:
      "نگاهی به ارتباط سالم، مرزبندی عاطفی و شناخت نیازها و احساسات.",
    href: "/psychology",
  },
  {
    title: "سبک زندگی و آشپزی",
    tag: "زندگی روزمره",
    description:
      "از دستورهای ساده و ایده‌های خوشمزه تا نظم خانه و عادت‌های روزانه.",
    href: "/cooking",
  },
];

export default function MagazinePage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "مجله" },
      ]}
    >
      <div className="pb-12">
        <FortuneIntro
          eyebrow="مجله نیلوا‌مون"
          title="از دنیای درون تا زندگی روزمره"
          description="اینجا جایی برای کنجکاوی، یادگیری و کشف چیزهای تازه است؛ از روان‌شناسی و خودشناسی تا تعبیر خواب و نمادها، رابطه‌های انسانی، سبک زندگی و آشپزی."
        />

        <section className="mx-auto max-w-4xl" aria-labelledby="magazine-topics-title">
          <h2
            id="magazine-topics-title"
            className="text-xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            موضوع‌های مجله
          </h2>

          <p className="mt-3 text-sm leading-8" style={{ color: "var(--muted)" }}>
            هر موضوع از مجله، صفحه‌ی اختصاصی خودش را دارد. یکی را انتخاب کن و
            از همان‌جا شروع کن.
          </p>

          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <li key={topic.title}>
                <Link
                  href={topic.href}
                  className="block h-full rounded-3xl border p-5 transition hover:-translate-y-1"
                  style={{
                    background: "var(--glass-bg)",
                    borderColor: "var(--glass-border)",
                    boxShadow: "var(--glass-shadow)",
                  }}
                >
                  <span
                    className="text-xs font-medium"
                    style={{ color: "var(--gold-text)" }}
                  >
                    {topic.tag}
                  </span>
                  <h3
                    className="mt-3 text-lg font-bold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {topic.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-8"
                    style={{ color: "var(--muted)" }}
                  >
                    {topic.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <PageLinks
          title="بخش‌های دیگر نیلوا‌مون"
          description="مجله فقط یکی از مسیرهاست؛ این تجربه‌ها هم در دسترس تو هستند."
          items={[
            {
              title: "همه‌ی فال‌ها",
              description: "فهرست کامل فال‌های نیلوا‌مون.",
              href: "/fal",
            },
            {
              title: "تعبیر خواب",
              description: "خوابت را بنویس و برداشت نمادینش را ببین.",
              href: "/tabir-khab",
            },
            {
              title: "اطلس نمادها",
              description: "آشنایی با ریشه و مفهوم نمادها.",
              href: "/#symbols-atlas",
            },
            {
              title: "تقویم نیلوا‌مون",
              description: "تقویم شمسی و تاریخ امروز.",
              href: "/calendar",
            },
          ]}
        />
      </div>
    </FortunePageShell>
  );
}
