import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PsychTestRunner from "@/components/psychology/PsychTestRunner";
import JsonLd from "@/components/sections/JsonLd";
import { SectionNote } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { getPsychologyTest } from "@/data/psychology";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

/* مسیر بدون محتوای منتشرشده به‌صورت درخواستی رندر می‌شود. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

/* آزمون منتشرشده‌ای وجود ندارد؛ مسیر فقط برای آزمون‌های واقعی پاسخ می‌دهد. */

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const test = getPsychologyTest(slug);

  if (!test) return {};

  return {
    title: `${test.title} | آزمون روان‌شناسی نیلوا‌مون`,
    description: test.summary,
    alternates: { canonical: `/psychology/tests/${test.slug}` },
    openGraph: {
      title: test.title,
      description: test.summary,
      url: `/psychology/tests/${test.slug}`,
      locale: "fa_IR",
      type: "website",
      images: [{ url: "/og-image.jpg", alt: test.title }],
    },
  };
}

export default async function PsychologyTestPage({ params }: PageProps) {
  const { slug } = await params;
  const test = getPsychologyTest(slug);

  if (!test) notFound();

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "روان‌شناسی", href: "/psychology" },
        { label: "آزمون‌ها", href: "/psychology/tests" },
        { label: test.title },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "روان‌شناسی", path: "/psychology" },
          { name: "آزمون‌ها", path: "/psychology/tests" },
          { name: test.title, path: `/psychology/tests/${test.slug}` },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: test.title,
          description: test.summary,
          path: `/psychology/tests/${test.slug}`,
        })}
      />

      <div className="nv-page nv-page--psychology">
        <article className="nv-article">
          <header className="nv-article__head">
            <Link href="/psychology/tests" className="nv-badge">
              آزمون روان‌شناسی
            </Link>

            <h1 className="nv-article__title">{test.title}</h1>
            <p className="nv-article__summary">{test.summary}</p>

            <p className="nv-article__meta">
              <span>{test.instrument}</span>
              <span>· منبع: {test.source}</span>
              <span>· {test.administration}</span>
            </p>
          </header>

          <SectionNote title="روش نمره‌گذاری">
            <p>{test.scoringNote}</p>
          </SectionNote>

          <PsychTestRunner test={test} />
        </article>
      </div>
    </FortunePageShell>
  );
}
