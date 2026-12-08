import type { Metadata } from "next";

import IstikharaResult from "@/components/fortune/istikhara/IstikharaResult";
import FortuneNotes from "@/components/fortune/ui/FortuneNotes";
import FortunePageIntro from "@/components/fortune/ui/FortunePageIntro";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import FortuneRelatedLinks from "@/components/fortune/shared/FortuneRelatedLinks";
import {
  ISTIKHARA_DISCLAIMER,
  ISTIKHARA_METHODS,
  ISTIKHARA_STEPS,
} from "@/data/fortunes/istikhara";

export const metadata: Metadata = {
  title: "استخاره نمادین با آیه، ترجمه و تفسیر",
  description:
    "استخاره‌ی نمادین نیلوا‌مون با آیه‌ی قرآن، ترجمه، نام سوره و شماره آیه، نتیجه و تفسیر. روش انجام استخاره و نکات مهم درباره‌ی آن را بخوان.",
  alternates: {
    canonical: "/fal/istikhara",
  },
};

export default function IstikharaPage() {
  return (
    <FortunePageShell
      breadcrumbs={[{ label: "فال‌ها", href: "/fal" }, { label: "استخاره" }]}
    >
      <div className="fe fe-page pb-12" data-variant="istikhara">
        <FortunePageIntro
          image="/images/experiences/istikhara.jpg"
          imageAlt="استخاره با قرآن و آیات برای طلب خیر"
          nameplate="استخاره"
          subtitle="طلب خیر با آیه‌ای از قرآن"
          primaryHref="#istikhara"
          primaryLabel="نیت می‌کنم"
          eyebrow="استخاره در نیلوا‌مون"
          title="برای تصمیمت طلب خیر کن"
          description="استخاره یعنی طلب خیر از خدا. این بخش، استخاره‌ای نمادین است: پس از نیت و ذکر، یکی از آیات مجموعه همراه با ترجمه، نام سوره، نتیجه و تفسیر نمایش داده می‌شود."
        />

        <FortuneNotes label="پیش از استخاره">
          <h2 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
            پیش از استخاره
          </h2>

          <ol
            className="mt-4 space-y-3 text-sm leading-8"
            style={{ color: "var(--muted)" }}
          >
            {ISTIKHARA_STEPS.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span
                  className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    background: "var(--surface)",
                    color: "var(--plum)",
                    border: "1px solid var(--border)",
                  }}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </FortuneNotes>

        <IstikharaResult />

        <FortuneNotes label="روش‌های استخاره">
          <h2 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--foreground)" }}>
            روش‌های رایج استخاره
          </h2>

          <div className="mt-5 space-y-4">
            {ISTIKHARA_METHODS.map((method) => (
              <div
                key={method.title}
                className="rounded-2xl border p-5"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <h3 className="font-bold" style={{ color: "var(--foreground)" }}>
                  {method.title}
                </h3>
                <p className="mt-2 text-sm leading-8" style={{ color: "var(--muted)" }}>
                  {method.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-9" style={{ color: "var(--muted)" }}>
            این بخش مانند روش اول، به‌صورت نمادین یک آیه را می‌گشاید. برای
            استخاره‌ی واقعی، قاعده و فهرست را از منبع معتبر دینی یا مرجع مورد
            اعتمادت بگیر.
          </p>

          <p
            className="mt-6 rounded-2xl border p-4 text-xs leading-7"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface)",
              color: "var(--muted)",
            }}
          >
            {ISTIKHARA_DISCLAIMER}
          </p>
        </FortuneNotes>

        <FortuneRelatedLinks current="/fal/istikhara" />
      </div>
    </FortunePageShell>
  );
}
