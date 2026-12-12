import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import DreamLetterArchive from "@/components/dream/DreamLetterArchive";
import {
  DREAM_PER_PAGE,
  dreamLetters,
  dreamPageNumbers,
  getDreamLetter,
  symbolsByLetter,
} from "@/data/dream-library";
import { faNumber } from "@/lib/calendar";

type PageProps = {
  params: Promise<{ letter: string; page: string }>;
};

/**
 * صفحه‌ی دوم و بعدِ آرشیو یک حرف.
 * صفحه‌ی اول مسیر بدون /page دارد؛ پس این مسیر از ۲ شروع می‌شود.
 */
export function generateStaticParams() {
  const params = dreamLetters.flatMap((letter) => {
    const totalPages = Math.ceil(
      symbolsByLetter(letter.letter).length / DREAM_PER_PAGE
    );

    return dreamPageNumbers(totalPages).map((page) => ({
      letter: letter.slug,
      page: String(page),
    }));
  });

  /* Cache Components دست‌کم یک پارامتر می‌خواهد؛ مسیر نامعتبر 404 می‌شود. */
  return params.length > 0 ? params : [{ letter: dreamLetters[0].slug, page: "2" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { letter: slug, page: pageParam } = await params;
  const letter = getDreamLetter(slug);
  const page = Number(pageParam);

  if (!letter || !Number.isInteger(page) || page < 2) return {};

  const count = symbolsByLetter(letter.letter).length;
  const totalPages = Math.max(1, Math.ceil(count / DREAM_PER_PAGE));
  const path = `/tabir-khab/library/letter/${letter.slug}/page/${page}`;
  const indexable = page <= totalPages;
  const title = `تعبیر خواب با حرف «${letter.letter}» — صفحه‌ی ${faNumber(page)}`;
  const description = `صفحه‌ی ${faNumber(page)} از نمادهای خوابی که با حرف «${
    letter.letter
  }» شروع می‌شوند؛ ${faNumber(count)} نماد در کتابخانه‌ی نیلوا‌مون.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    robots: indexable ? undefined : { index: false, follow: true },
  };
}

export default function DreamLetterPagedPage({ params }: PageProps) {
  return (
    <Suspense fallback={<LetterPageFallback />}>
      <DreamLetterPagedContent params={params} />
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

async function DreamLetterPagedContent({ params }: PageProps) {
  const { letter, page: pageParam } = await params;
  const page = Number(pageParam);

  if (!Number.isInteger(page) || page < 2) notFound();

  return <DreamLetterArchive letterSlug={letter} page={page} />;
}
