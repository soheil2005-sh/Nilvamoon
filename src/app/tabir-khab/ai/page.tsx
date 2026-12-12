import type { Metadata } from "next";

import DreamChat from "@/components/dream/ai/DreamChat";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import JsonLd from "@/components/sections/JsonLd";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

const TITLE = "همراه هوشمند نیلوا‌مون؛ تعبیر خواب با هوش مصنوعی";
const DESCRIPTION =
  "خوابت را بنویس و با همراه هوشمند نیلوا‌مون گفت‌وگو کن؛ نمادهای اصلی خواب، برداشت احتمالی و پرسش‌های تکمیلی در یک گفت‌وگوی فارسی و آرام.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tabir-khab/ai" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tabir-khab/ai",
    locale: "fa_IR",
    type: "website",
  },
};

export default function DreamAiPage() {
  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "تعبیر خواب", href: "/tabir-khab" },
        { label: "همراه هوشمند نیلوا‌مون" },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "تعبیر خواب", path: "/tabir-khab" },
          { name: "همراه هوشمند نیلوا‌مون", path: "/tabir-khab/ai" },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          path: "/tabir-khab/ai",
        })}
      />

      <div className="nv-page nv-page--dream nv-dc-page pb-16">
        <DreamChat />
      </div>
    </FortunePageShell>
  );
}
