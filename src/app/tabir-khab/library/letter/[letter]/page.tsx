import type { Metadata } from "next";
import { Suspense } from "react";

import DreamLetterArchive from "@/components/dream/DreamLetterArchive";
import {
  dreamLetters,
  getDreamLetter,
  symbolsByLetter,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

type PageProps = {
  params: Promise<{ letter: string }>;
};

export function generateStaticParams() {
  return dreamLetters.map((letter) => ({ letter: letter.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { letter: slug } = await params;
  const letter = getDreamLetter(slug);

  if (!letter) return {};

  const count = symbolsByLetter(letter.letter).length;
  const title = `تعبیر خواب با حرف «${letter.letter}»`;
  const description = count
    ? `تعبیر خواب نمادهایی که با حرف «${letter.letter}» شروع می‌شوند؛ ${faNumber(
        count
      )} نماد در کتابخانه‌ی نیلوا‌مون، همراه با تصویر و صفحه‌ی مستقل هر نماد.`
    : `آرشیو کتابخانه‌ی تعبیر خواب نیلوا‌مون برای حرف «${letter.letter}»؛ این حرف هنوز نمادی ندارد.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/tabir-khab/library/letter/${letter.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/tabir-khab/library/letter/${letter.slug}`,
      locale: "fa_IR",
      type: "website",
    },
  };
}

/**
 * Next.js 16 با Turbopack در ناوبری فوری، داده‌ی مسیر (params) را باید
 * داخل مرز Suspense بخواند. برای همین خواندن پارامتر به کامپوننت فرزند
 * منتقل شده و همین صفحه فقط مرز و fallback را می‌سازد.
 */
export default function DreamLetterPage({ params }: PageProps) {
  return (
    <Suspense fallback={<LetterPageFallback />}>
      <DreamLetterContent params={params} />
    </Suspense>
  );
}

function LetterPageFallback() {
  return (
    <div className="nv-page nv-page--dream" aria-busy="true">
      <div className="nv-dl-skeleton">
        <span className="nv-dl-skeleton__line nv-dl-skeleton__line--title" />
        <span className="nv-dl-skeleton__line" />
        <span className="nv-dl-skeleton__line nv-dl-skeleton__line--short" />
        <span className="nv-sr-only">در حال بارگذاری نمادهای این حرف…</span>
      </div>
    </div>
  );
}

async function DreamLetterContent({ params }: PageProps) {
  const { letter } = await params;

  return <DreamLetterArchive letterSlug={letter} page={1} />;
}
