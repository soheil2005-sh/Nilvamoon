import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Cesd20Test from "@/components/psychology/Cesd20Test";
import Dass42Experience from "@/components/psychology/Dass42Experience";
import Gad7Test from "@/components/psychology/Gad7Test";
import PsychTestRunner from "@/components/psychology/PsychTestRunner";
import ScreeningExperience from "@/components/psychology/ScreeningExperience";
import JsonLd from "@/components/sections/JsonLd";
import { SectionNote } from "@/components/sections/SectionParts";
import FortunePageShell from "@/components/fortune/shared/FortunePageShell";
import { getPsychologyTest } from "@/data/psychology";
import { CESD_CONTENT } from "@/data/psychology-tests/cesd-20";
import { GAD7_CONTENT } from "@/data/psychology-tests/gad-7";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";

/* مسیر بدون محتوای منتشرشده به‌صورت درخواستی رندر می‌شود. */
export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const test = getPsychologyTest(slug);

  if (!test) return {};

  const title =
    test.seoTitle ?? `${test.title} | آزمون روان‌شناسی نیلوا‌مون`;
  const description = test.metaDescription ?? test.summary;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/psychology/tests/${test.slug}` },
    openGraph: {
      title,
      description,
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

  const crumbLabel =
    test.kind === "dass42" ? "آزمون DASS-42" : test.title;
  const path = `/psychology/tests/${test.slug}`;

  return (
    <FortunePageShell
      breadcrumbs={[
        { label: "روان‌شناسی", href: "/psychology" },
        { label: "آزمون‌ها", href: "/psychology/tests" },
        { label: crumbLabel },
      ]}
    >
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "روان‌شناسی", path: "/psychology" },
          { name: "آزمون‌ها", path: "/psychology/tests" },
          { name: crumbLabel, path },
        ])}
      />
      <JsonLd
        data={webPageJsonLd({
          name: test.seoTitle ?? test.title,
          description: test.metaDescription ?? test.summary,
          path,
          type: "WebApplication",
        })}
      />

      <div className="nv-page nv-page--psychology">
        {test.kind === "dass42" ? (
          <Dass42Experience />
        ) : test.kind === "cesd20" ? (
          <ScreeningExperience
            content={CESD_CONTENT}
            runner={<Cesd20Test />}
          />
        ) : test.kind === "gad7" ? (
          <ScreeningExperience content={GAD7_CONTENT} runner={<Gad7Test />} />
        ) : (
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
        )}
      </div>
    </FortunePageShell>
  );
}
